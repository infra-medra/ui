import {
  ChangeDetectionStrategy,
  Component,
  DOCUMENT,
  ElementRef,
  OnDestroy,
  Renderer2,
  TemplateRef,
  ViewContainerRef,
  afterRenderEffect,
  booleanAttribute,
  computed,
  contentChild,
  inject,
  input,
  untracked,
  viewChild,
} from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { OverlayService, OverlayTemplateHandle } from '../overlay/overlay.service';
import { DEFAULT_BACKDROP_CLASS } from '../overlay/overlay-defaults';
import { ProgressSpinnerComponent } from '../progress-spinner/progress-spinner.component';
import { mergeClasses } from '../utils/merge-classes';

const MASK_CLASS =
  'absolute inset-0 z-10 flex items-center justify-center bg-surface-0/70 backdrop-blur-[1px] dark:bg-surface-900/70';

/** The full-screen blocks open in one document, oldest first, and the `body`'s `aria-busy` before the first. */
interface FullScreenState {
  readonly open: BlockUiComponent[];
  readonly previousBusy: string | null;
}

const FULL_SCREEN_STATE = new WeakMap<Document, FullScreenState>();

/**
 * Blocks interaction with part of the page, or all of it, while work is in progress, under a mask
 * that shows a `ProgressSpinner` or a projected `<ng-template>`. The mask is `role="status"` with
 * `aria-live="polite"`, labelled by `blockedLabel` (default `'Loading'`), and the blocked region
 * gets `aria-busy="true"` until it is unblocked or this component is destroyed.
 *
 * **Wrapped content** (default): `<med-block-ui [blocked]="saving()">...form...</med-block-ui>`
 * puts the content in a wrapper that becomes `inert` while blocked, which removes it from focus,
 * pointer interaction and assistive technology in one step. The mask is a sibling of the wrapper,
 * so `inert` never disables the mask itself. It stays scoped to this component's box rather than
 * escaping into a page-level overlay, so it moves with its content as the page scrolls.
 *
 * **`target`**: a plain `HTMLElement` reference (a template reference variable on any element)
 * blocks that element instead, and this component renders no wrapper of its own. Blocking moves
 * the already-rendered mask into the target with `Renderer2.appendChild()`, so its bindings keep
 * working, and makes the target `inert` and `aria-busy="true"`. The mask's `absolute inset-0`
 * needs a positioned target, so the target gets an inline `position: relative` when its computed
 * position is `static`. The target's previous inline `position`, `inert` and `aria-busy` are
 * restored on unblock and on destroy.
 *
 * **`fullScreen`**: blocking opens a page-wide mask through `OverlayService`, so it reuses the
 * shared backdrop, focus trap and scroll blocking. Focus moves into the mask, which is focusable,
 * and Tab and Shift+Tab keep it there; Escape and backdrop clicks do not unblock, since only the
 * app knows when the work is done. The `body` gets `aria-busy="true"` while any full-screen block
 * is open, and gets its earlier value back when the last one closes. On unblock or destroy the
 * mask closes and focus returns to where it was, or, while another full-screen block is still
 * open, to that block's mask. The mask only opens in the browser, never during server rendering.
 *
 * **`maskClass`** is merged onto the mask, or onto the full-screen backdrop, through
 * `mergeClasses`, so a consumer `z-*`, `bg-*` or blur class replaces the default. There is no
 * `autoZIndex`/`baseZIndex`: an element mask only stacks within its own element, and the
 * full-screen mask follows the CDK overlay container's stacking, like every other overlay here.
 */
@Component({
  selector: 'med-block-ui',
  standalone: true,
  imports: [NgTemplateOutlet, ProgressSpinnerComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class]': 'hostClass()' },
  template: `
    @if (!target()) {
      <div
        [attr.inert]="blocked() && !fullScreen() ? '' : null"
        [attr.aria-busy]="blocked() && !fullScreen() ? 'true' : null"
      >
        <ng-content />
      </div>
    }
    @if (blocked() && !fullScreen()) {
      <div
        #mask
        [class]="maskClasses()"
        role="status"
        aria-live="polite"
        [attr.aria-label]="blockedLabel()"
      >
        <ng-container [ngTemplateOutlet]="maskContent" />
      </div>
    }
    <ng-template #fullScreenMask>
      <div
        class="flex items-center justify-center outline-none"
        tabindex="0"
        cdkFocusInitial
        role="status"
        aria-live="polite"
        [attr.aria-label]="blockedLabel()"
      >
        <ng-container [ngTemplateOutlet]="maskContent" />
      </div>
    </ng-template>
    <ng-template #maskContent>
      @if (template(); as t) {
        <ng-container [ngTemplateOutlet]="t" />
      } @else {
        <med-progress-spinner />
      }
    </ng-template>
  `,
})
export class BlockUiComponent implements OnDestroy {
  private readonly renderer = inject(Renderer2);
  private readonly overlayService = inject(OverlayService);
  private readonly viewContainerRef = inject(ViewContainerRef);
  private readonly document = inject(DOCUMENT);

  readonly blocked = input(false, { transform: booleanAttribute });
  /** Default is English — see roadmap/decisoes-produto.md, Phase 2, "i18n support". */
  readonly blockedLabel = input('Loading');
  readonly class = input('', { alias: 'class' });
  /** Blocks this external element instead of wrapped `<ng-content>` — see the class doc's "target" section. */
  readonly target = input<HTMLElement | null>(null);
  /** Blocks the whole page with a page-wide mask while `blocked` — see the class doc's "fullScreen" section. */
  readonly fullScreen = input(false, { transform: booleanAttribute });
  /** Classes merged onto the mask, or onto the full-screen backdrop, replacing conflicting defaults. */
  readonly maskClass = input('');

  protected readonly template = contentChild(TemplateRef);
  private readonly maskRef = viewChild<ElementRef<HTMLElement>>('mask');
  private readonly fullScreenMask = viewChild.required<TemplateRef<unknown>>('fullScreenMask');

  protected readonly hostClass = computed(() => mergeClasses('relative block', this.class()));
  protected readonly maskClasses = computed(() => mergeClasses(MASK_CLASS, this.maskClass()));

  /** The target currently holding the re-parented mask, and what this component changed on it. */
  private attachedTarget: HTMLElement | null = null;
  private previousTargetPosition: string | null = null;
  private previousTargetInert = false;
  private previousTargetBusy: string | null = null;

  private fullScreenHandle: OverlayTemplateHandle | null = null;
  private fullScreenPanel: HTMLElement | null = null;
  /** Where focus goes when this full-screen mask closes with no other one left to hold it. */
  private restoreFocusTo: HTMLElement | null = null;
  private backdropClasses: string[] = [];

  constructor() {
    afterRenderEffect(() => {
      const target = this.target();
      const maskEl = this.maskRef()?.nativeElement;

      if (target && this.blocked() && maskEl) {
        if (this.attachedTarget !== target) {
          this.detachFromTarget();
          this.attachedTarget = target;
          // The computed position covers both an inline `static` and a stylesheet-driven one
          // (e.g. a Tailwind `absolute` class, which is left alone). Browsers report `static` for
          // an unpositioned element; environments without layout, such as jsdom, may report ''.
          const position = this.document.defaultView?.getComputedStyle(target).position ?? '';
          if (position === '' || position === 'static') {
            this.previousTargetPosition = target.style.position;
            target.style.position = 'relative';
          }
          this.previousTargetInert = target.hasAttribute('inert');
          this.previousTargetBusy = target.getAttribute('aria-busy');
          target.setAttribute('inert', '');
          target.setAttribute('aria-busy', 'true');
        }
        this.renderer.appendChild(target, maskEl);
      } else {
        this.detachFromTarget();
      }
    });

    // `afterRenderEffect`, not `effect()`: it never runs during server rendering, so the overlay
    // and the `body` attribute are only touched in the browser, as in Drawer and Dialog.
    afterRenderEffect(() => {
      const open = this.fullScreen() && this.blocked();
      const extraClass = this.maskClass();
      untracked(() => (open ? this.openFullScreen(extraClass) : this.closeFullScreen()));
    });
  }

  ngOnDestroy(): void {
    this.detachFromTarget();
    this.closeFullScreen();
  }

  private openFullScreen(extraClass: string): void {
    const backdropClasses = mergeClasses(...DEFAULT_BACKDROP_CLASS, extraClass)
      .split(' ')
      .filter(Boolean);
    if (this.fullScreenHandle) {
      const backdrop = this.fullScreenHandle.overlayRef.backdropElement;
      backdrop?.classList.remove(...this.backdropClasses);
      backdrop?.classList.add(...backdropClasses);
      this.backdropClasses = backdropClasses;
      return;
    }
    this.backdropClasses = backdropClasses;
    this.restoreFocusTo = this.document.activeElement as HTMLElement | null;
    this.fullScreenHandle = this.overlayService.openGlobalTemplate(
      this.fullScreenMask(),
      this.viewContainerRef,
      {
        position: 'center',
        hasBackdrop: true,
        backdropClass: backdropClasses,
        panelClass: ['outline-none'],
        closeOnEscape: false,
        closeOnBackdropClick: false,
        closeOnOutsideClick: false,
        trapFocus: true,
        // Restored by `closeFullScreen()`, which knows about the other full-screen blocks.
        restoreFocus: false,
      },
    );
    const state = FULL_SCREEN_STATE.get(this.document) ?? {
      open: [],
      previousBusy: this.document.body.getAttribute('aria-busy'),
    };
    FULL_SCREEN_STATE.set(this.document, state);
    state.open.push(this);
    this.document.body.setAttribute('aria-busy', 'true');
    this.fullScreenPanel =
      this.fullScreenHandle.overlayRef.overlayElement.querySelector<HTMLElement>('[role="status"]');
    this.fullScreenPanel?.focus();
  }

  private closeFullScreen(): void {
    if (!this.fullScreenHandle) {
      return;
    }
    const handle = this.fullScreenHandle;
    const restoreFocusTo = this.restoreFocusTo;
    this.fullScreenHandle = null;
    this.fullScreenPanel = null;
    this.restoreFocusTo = null;
    handle.close();

    const state = FULL_SCREEN_STATE.get(this.document);
    const index = state ? state.open.indexOf(this) : -1;
    if (!state || index === -1) {
      restoreFocusTo?.focus();
      return;
    }
    state.open.splice(index, 1);
    // A block opened after this one saved this mask as its focus origin; hand it this block's
    // origin instead, so focus can still get back there once the newer block closes too.
    const newer = state.open[index];
    if (newer) {
      newer.restoreFocusTo = restoreFocusTo;
    }
    const top = state.open.at(-1);
    if (top) {
      top.fullScreenPanel?.focus();
      return;
    }
    FULL_SCREEN_STATE.delete(this.document);
    restoreFocusTo?.focus();
    if (state.previousBusy === null) {
      this.document.body.removeAttribute('aria-busy');
    } else {
      this.document.body.setAttribute('aria-busy', state.previousBusy);
    }
  }

  private detachFromTarget(): void {
    const target = this.attachedTarget;
    if (target) {
      if (this.previousTargetPosition !== null) {
        target.style.position = this.previousTargetPosition;
      }
      if (!this.previousTargetInert) {
        target.removeAttribute('inert');
      }
      if (this.previousTargetBusy === null) {
        target.removeAttribute('aria-busy');
      } else {
        target.setAttribute('aria-busy', this.previousTargetBusy);
      }
    }
    this.attachedTarget = null;
    this.previousTargetPosition = null;
    this.previousTargetInert = false;
    this.previousTargetBusy = null;
  }
}
