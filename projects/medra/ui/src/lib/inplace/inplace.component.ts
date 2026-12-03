import { NgTemplateOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  TemplateRef,
  afterRenderEffect,
  booleanAttribute,
  computed,
  contentChild,
  input,
  model,
  output,
  viewChild,
} from '@angular/core';
import { ButtonDirective } from '../button/button.directive';
import { IconComponent } from '../icon/icon.component';
import { mergeClasses } from '../utils/merge-classes';
import { InplaceContentDirective, InplaceDisplayDirective } from './inplace.directives';

/** Context of Inplace's `#content` template. */
export interface InplaceContentTemplateContext {
  /** Closes the inplace, passing the event on to `deactivate`. */
  closeCallback: (event?: Event) => void;
}

/**
 * Inplace primitive (Tier 3): click-to-edit toggle between a compact display view and a richer
 * content view, typically a form control:
 * `<med-inplace><span medInplaceDisplay>{{ value }}</span><input medInplaceContent /></med-inplace>`.
 *
 * **Views**: the display view is a native `<button>` holding the `medInplaceDisplay` content, so
 * Enter and Space open it. The content view holds the `medInplaceContent` content and, when given,
 * a `#content` template. Projected content stays in the DOM while closed (toggled with `hidden`),
 * so a form control keeps what was typed across a close and reopen. A `#content` template is
 * rendered on the first activation and kept afterwards, so it can hold content that should only
 * load once the user asks for it; its context's `closeCallback(event)` closes the inplace.
 *
 * **Opening and closing**: clicking the display button opens it unless `disabled` or
 * `preventClick`. `open()` and `close()` do the same from code: `open()` does nothing while
 * `disabled` or already open, `preventClick` does not block it, and `close()` does nothing while
 * closed. `activate` and `deactivate` are emitted only when the state changes, through the display
 * button, the close button, Escape, the methods or `closeCallback`; writing `active` directly emits
 * nothing. Opening moves focus to the first focusable element in the content; closing returns it to
 * the display button. With `closable`, a close button (labeled by `closeLabel`) is shown and Escape
 * inside the content closes it, unless a nested element already handled the key; an Escape it
 * handles does not propagate, so it does not also close an enclosing dialog or drawer.
 *
 * **Name and classes**: the display button is named by its content, or by `displayAriaLabel`
 * when the content alone does not say it edits something. The label replaces the content as the
 * name, so include the displayed value in it (e.g. "Edit name, Jane Doe"): screen reader users
 * then still hear the value, and speech input users can say what they see. `class` sizes the host,
 * the one element always present; `displayClass` and `contentClass` are merged into the display
 * button and the content region.
 */
@Component({
  selector: 'med-inplace',
  standalone: true,
  imports: [
    NgTemplateOutlet,
    ButtonDirective,
    IconComponent,
    InplaceDisplayDirective,
    InplaceContentDirective,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class]': 'hostClass()' },
  template: `
    <button
      #displayButton
      type="button"
      [hidden]="active()"
      [disabled]="disabled()"
      [attr.aria-label]="displayAriaLabel()"
      [class]="displayClasses()"
      (click)="onDisplayClick($event)"
    >
      <ng-content select="[medInplaceDisplay]" />
    </button>
    <div [hidden]="!active()" [class]="contentClasses()" (keydown)="onContentKeydown($event)">
      <div #contentWrapper class="min-w-0 flex-1" tabindex="-1">
        <ng-content select="[medInplaceContent]" />
        @if (contentRendered()) {
          @if (contentTemplate(); as tpl) {
            <ng-container *ngTemplateOutlet="tpl; context: contentTemplateContext" />
          }
        }
      </div>
      @if (closable()) {
        <button
          medButton
          type="button"
          variant="text"
          severity="secondary"
          iconOnly
          class="size-7 shrink-0 p-1"
          [attr.aria-label]="closeLabel()"
          (click)="close($event)"
        >
          <med-icon name="x-mark" variant="mini" />
        </button>
      }
    </div>
  `,
})
export class InplaceComponent {
  /** Whether the content view is shown; two-way bindable. */
  readonly active = model(false);
  /** Shows a close button in the content view and lets Escape close it. */
  readonly closable = input(false, { transform: booleanAttribute });
  /** Disables the display button and `open()`. */
  readonly disabled = input(false, { transform: booleanAttribute });
  /** Stops a click on the display button from opening it; `open()` still works. */
  readonly preventClick = input(false, { transform: booleanAttribute });
  /** Accessible name of the display button, replacing its content; include the displayed value. */
  readonly displayAriaLabel = input<string | null>(null);
  /** Accessible name of the close button. Default is English, see roadmap/decisoes-produto.md, Phase 2, "i18n support". */
  readonly closeLabel = input('Close');
  /** Classes merged into the host. */
  readonly class = input('', { alias: 'class' });
  /** Classes merged into the display button. */
  readonly displayClass = input('');
  /** Classes merged into the content region. */
  readonly contentClass = input('');

  /** Emitted when the inplace opens, with the triggering event when there is one. */
  readonly activate = output<Event | void>();
  /** Emitted when the inplace closes, with the triggering event when there is one. */
  readonly deactivate = output<Event | void>();

  /** Content template, rendered from the first activation, with `closeCallback` in its context. */
  protected readonly contentTemplate =
    contentChild<TemplateRef<InplaceContentTemplateContext>>('content');
  protected readonly contentTemplateContext: InplaceContentTemplateContext = {
    closeCallback: (event?: Event) => this.close(event),
  };

  private everActive = false;
  /** True from the first activation on, so the `#content` template is kept once rendered. */
  protected readonly contentRendered = computed(() => {
    if (this.active()) {
      this.everActive = true;
    }
    return this.everActive;
  });

  protected readonly hostClass = computed(() => mergeClasses('block', this.class()));

  protected readonly displayClasses = computed(() =>
    mergeClasses(
      'block w-full rounded-md px-2 py-1 text-left transition-colors duration-(--transition-duration-base)',
      'hover:bg-surface-100 dark:hover:bg-surface-800',
      'focus-visible:outline-none focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-brand-500 dark:focus-visible:ring-brand-400',
      'disabled:pointer-events-none disabled:opacity-(--opacity-disabled)',
      'cursor-pointer',
      this.displayClass(),
    ),
  );

  protected readonly contentClasses = computed(() =>
    mergeClasses('flex items-start gap-1', this.contentClass()),
  );

  private readonly displayButtonRef =
    viewChild.required<ElementRef<HTMLButtonElement>>('displayButton');
  private readonly contentWrapperRef =
    viewChild.required<ElementRef<HTMLElement>>('contentWrapper');
  private wasActive = false;

  constructor() {
    // Moves focus into the content on opening and back to the display button on closing, after
    // the DOM reflects the new `active` value, so the target is visible and focusable.
    afterRenderEffect(() => {
      const active = this.active();
      if (active === this.wasActive) {
        return;
      }
      this.wasActive = active;
      if (active) {
        const wrapper = this.contentWrapperRef().nativeElement;
        const focusable = wrapper.querySelector<HTMLElement>(
          'input, textarea, select, button, [href], [tabindex]:not([tabindex="-1"])',
        );
        (focusable ?? wrapper).focus();
      } else {
        this.displayButtonRef().nativeElement.focus();
      }
    });
  }

  /** Opens the content view, unless disabled or already open, and emits `activate`. */
  open(event?: Event): void {
    if (this.disabled() || this.active()) {
      return;
    }
    this.active.set(true);
    this.activate.emit(event);
  }

  /** Closes the content view, unless already closed, and emits `deactivate`. */
  close(event?: Event): void {
    if (!this.active()) {
      return;
    }
    this.active.set(false);
    this.deactivate.emit(event);
  }

  protected onDisplayClick(event: Event): void {
    if (this.preventClick()) {
      return;
    }
    this.open(event);
  }

  protected onContentKeydown(event: KeyboardEvent): void {
    if (event.key !== 'Escape' || !this.closable() || event.defaultPrevented) {
      return;
    }
    event.preventDefault();
    // Keeps the Escape the inplace consumed from also closing an enclosing dialog or drawer.
    event.stopPropagation();
    this.close(event);
  }
}
