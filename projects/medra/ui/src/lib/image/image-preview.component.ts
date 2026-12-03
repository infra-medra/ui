import { NgTemplateOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  TemplateRef,
  afterNextRender,
  computed,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { ButtonDirective } from '../button/button.directive';
import { IconComponent } from '../icon/icon.component';
import type { ImagePreviewTemplateContext } from './image.component';

/**
 * Internal content of `ImageComponent`'s preview dialog, opened through
 * `OverlayService.openGlobal()`; not part of the public API. The overlay service provides the
 * backdrop, Escape, the focus trap and focus restoration.
 *
 * The host is a modal `dialog` named by `alt`, or by `dialogLabel` when there is no `alt`. A
 * toolbar rotates the image by ±90 degrees (unbounded) and zooms it between 1x and 3x in 0.5
 * steps, both applied as one `transform`, and closes it. Each toolbar button is named by its label
 * input and shows its icon template when given. The close button carries `cdkFocusInitial`, for the
 * overlay's focus trap, and is also focused after the first render, so the dialog always opens with
 * focus on close. A `previewTemplate` replaces the `<img>` and receives `src`, `alt` and the
 * current `transform`. Rotate left and right reuse `arrow-path`, the left one mirrored, since the
 * icon set has no rotate pair.
 */
@Component({
  selector: 'med-image-preview',
  standalone: true,
  imports: [ButtonDirective, IconComponent, NgTemplateOutlet],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'flex max-h-[90vh] max-w-[90vw] flex-col',
    role: 'dialog',
    'aria-modal': 'true',
    '[attr.aria-label]': 'ariaLabel()',
  },
  template: `
    <div class="flex justify-end gap-1 p-2">
      <button
        medButton
        type="button"
        variant="text"
        severity="secondary"
        iconOnly
        [attr.aria-label]="rotateLeftLabel()"
        (click)="rotateLeft()"
      >
        @if (rotateLeftIconTemplate(); as tpl) {
          <ng-container [ngTemplateOutlet]="tpl" />
        } @else {
          <med-icon name="arrow-path" variant="mini" class="-scale-x-100" />
        }
      </button>
      <button
        medButton
        type="button"
        variant="text"
        severity="secondary"
        iconOnly
        [attr.aria-label]="rotateRightLabel()"
        (click)="rotateRight()"
      >
        @if (rotateRightIconTemplate(); as tpl) {
          <ng-container [ngTemplateOutlet]="tpl" />
        } @else {
          <med-icon name="arrow-path" variant="mini" />
        }
      </button>
      <button
        medButton
        type="button"
        variant="text"
        severity="secondary"
        iconOnly
        [disabled]="!canZoomOut()"
        [attr.aria-label]="zoomOutLabel()"
        (click)="zoomOut()"
      >
        @if (zoomOutIconTemplate(); as tpl) {
          <ng-container [ngTemplateOutlet]="tpl" />
        } @else {
          <med-icon name="magnifying-glass-minus" variant="mini" />
        }
      </button>
      <button
        medButton
        type="button"
        variant="text"
        severity="secondary"
        iconOnly
        [disabled]="!canZoomIn()"
        [attr.aria-label]="zoomInLabel()"
        (click)="zoomIn()"
      >
        @if (zoomInIconTemplate(); as tpl) {
          <ng-container [ngTemplateOutlet]="tpl" />
        } @else {
          <med-icon name="magnifying-glass-plus" variant="mini" />
        }
      </button>
      <button
        #closeButton
        medButton
        type="button"
        variant="text"
        severity="secondary"
        iconOnly
        cdkFocusInitial
        [attr.aria-label]="closeLabel()"
        (click)="closeRequested.emit()"
      >
        @if (closeIconTemplate(); as tpl) {
          <ng-container [ngTemplateOutlet]="tpl" />
        } @else {
          <med-icon name="x-mark" variant="mini" />
        }
      </button>
    </div>
    <div class="flex flex-1 items-center justify-center overflow-auto px-4 pb-4">
      @if (previewTemplate(); as tpl) {
        <ng-container [ngTemplateOutlet]="tpl" [ngTemplateOutletContext]="templateContext()" />
      } @else {
        <img
          [src]="src()"
          [alt]="alt()"
          [attr.srcset]="srcSet()"
          [attr.sizes]="sizes()"
          class="max-h-full max-w-full object-contain transition-transform duration-(--transition-duration-base) motion-reduce:transition-none"
          [style.transform]="imageTransform()"
        />
      }
    </div>
  `,
})
export class ImagePreviewComponent {
  readonly src = input.required<string>();
  readonly alt = input('');
  readonly srcSet = input<string | null>(null);
  readonly sizes = input<string | null>(null);

  readonly dialogLabel = input('Image preview');
  readonly zoomInLabel = input('Zoom in');
  readonly zoomOutLabel = input('Zoom out');
  readonly rotateLeftLabel = input('Rotate left');
  readonly rotateRightLabel = input('Rotate right');
  readonly closeLabel = input('Close');

  readonly previewTemplate = input<TemplateRef<ImagePreviewTemplateContext> | null>(null);
  readonly zoomInIconTemplate = input<TemplateRef<void> | null>(null);
  readonly zoomOutIconTemplate = input<TemplateRef<void> | null>(null);
  readonly rotateLeftIconTemplate = input<TemplateRef<void> | null>(null);
  readonly rotateRightIconTemplate = input<TemplateRef<void> | null>(null);
  readonly closeIconTemplate = input<TemplateRef<void> | null>(null);

  readonly closeRequested = output<void>();

  protected readonly ariaLabel = computed(() => this.alt() || this.dialogLabel());

  protected readonly zoom = signal(1);
  protected readonly canZoomIn = computed(() => this.zoom() < 3);
  protected readonly canZoomOut = computed(() => this.zoom() > 1);

  /** Degrees, unbounded: repeated clicks keep turning past ±360. */
  protected readonly rotation = signal(0);
  protected readonly imageTransform = computed(
    () => `rotate(${this.rotation()}deg) scale(${this.zoom()})`,
  );
  protected readonly templateContext = computed<ImagePreviewTemplateContext>(() => ({
    $implicit: this.src(),
    src: this.src(),
    alt: this.alt(),
    transform: this.imageTransform(),
  }));

  private readonly closeButton = viewChild.required<ElementRef<HTMLButtonElement>>('closeButton');

  constructor() {
    afterNextRender(() => this.closeButton().nativeElement.focus());
  }

  protected zoomIn(): void {
    this.zoom.update((z) => Math.min(3, z + 0.5));
  }

  protected zoomOut(): void {
    this.zoom.update((z) => Math.max(1, z - 0.5));
  }

  protected rotateRight(): void {
    this.rotation.update((deg) => deg + 90);
  }

  protected rotateLeft(): void {
    this.rotation.update((deg) => deg - 90);
  }
}
