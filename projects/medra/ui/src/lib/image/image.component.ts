import { NgTemplateOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  OnDestroy,
  TemplateRef,
  booleanAttribute,
  computed,
  contentChild,
  inject,
  input,
  numberAttribute,
  output,
  signal,
} from '@angular/core';
import { IconComponent } from '../icon/icon.component';
import { OverlayHandle, OverlayService } from '../overlay/overlay.service';
import { mergeClasses } from '../utils/merge-classes';
import { ImagePreviewComponent } from './image-preview.component';

/** Context of Image's `#image` template. */
export interface ImageTemplateContext {
  /** The image source, also read with `let-src`. */
  $implicit: string;
  src: string;
  alt: string;
  /** Call from the template's `(error)` so `imageError` emits and the fallback shows. */
  errorCallback: (event: Event) => void;
}

/** Context of Image's `#preview` template, rendered inside the preview dialog. */
export interface ImagePreviewTemplateContext {
  /** The preview source (`previewImageSrc` or `src`), also read with `let-src`. */
  $implicit: string;
  src: string;
  alt: string;
  /** The current zoom and rotation, e.g. `rotate(90deg) scale(1.5)`, for `[style.transform]`. */
  transform: string;
}

export type ImageLoading = 'lazy' | 'eager';

/**
 * Image primitive (Tier 3): an `<img>` with an optional full-screen preview and a broken-image
 * fallback: `<med-image src="photo.jpg" alt="..." preview />`.
 *
 * **Image**: `src`, `alt`, `width`, `height`, `srcSet`, `sizes` and `loading` pass through to the
 * native `<img>`; `width` and `height` let the browser reserve its box before it loads. `class`
 * sizes and places the host; the `<img>`, the preview button and the fallback inherit its corner
 * rounding, so `class="rounded-lg"` rounds them all. `imageClass` and `imageStyle` style the `<img>`. An `#image` template
 * replaces the `<img>` and receives `src`, `alt` and an `errorCallback` to call from its `(error)`.
 *
 * **Fallback**: when the image fails to load, `imageError` emits the native event and a panel
 * with a photo icon takes its place, styled by `imageClass` too. The icon is named "Image failed to
 * load: {alt}", or hidden from assistive technology when there is no `alt`. A new `src` retries.
 * The fallback is never a preview button, since there is nothing to enlarge.
 *
 * **Preview**: with `preview`, the image sits in a button named by `previewLabel` followed by the
 * `alt`, so screen reader users still hear which image it opens. The button shows the library's
 * focus ring and, on hover or keyboard focus, an indicator (a magnifier or the `#indicator`
 * template). It opens a modal dialog through the shared `OverlayService`, named by `alt` or
 * `previewDialogLabel`, showing `previewImageSrc` (with `previewImageSrcSet` and
 * `previewImageSizes`) or `src`, or the `#preview` template, with buttons to rotate by 90 degrees,
 * zoom between 1x and 3x in 0.5 steps and close. Focus moves to the close button on opening, Tab
 * stays inside the dialog, Escape or the backdrop closes it, and focus returns to the preview
 * button. `opened` emits when it opens and `closed` once it has closed; destroying the image closes
 * it. The toolbar labels are inputs and its icons can be replaced with `#zoominicon`,
 * `#zoomouticon`, `#rotatelefticon`, `#rotaterighticon` and `#closeicon`. All labels default to
 * English, see roadmap/decisoes-produto.md, Phase 2, "i18n support".
 */
@Component({
  selector: 'med-image',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class]': 'hostClass()' },
  imports: [IconComponent, NgTemplateOutlet],
  template: `
    @if (imageFailed()) {
      <span [class]="fallbackClass()">
        <med-icon
          name="photo"
          variant="outline"
          class="size-8 text-surface-400 dark:text-surface-500"
          [ariaLabel]="brokenImageLabel()"
        />
      </span>
    } @else if (preview()) {
      <button
        type="button"
        [class]="previewButtonClass"
        [attr.aria-label]="previewButtonLabel()"
        (click)="openPreview()"
      >
        <ng-container [ngTemplateOutlet]="imageTpl" />
        <span data-indicator [class]="indicatorClass">
          @if (indicatorTemplate(); as tpl) {
            <ng-container [ngTemplateOutlet]="tpl" />
          } @else {
            <med-icon name="magnifying-glass-plus" variant="solid" class="size-6" />
          }
        </span>
      </button>
    } @else {
      <ng-container [ngTemplateOutlet]="imageTpl" />
    }

    <ng-template #imageTpl>
      @if (imageTemplate(); as tpl) {
        <ng-container [ngTemplateOutlet]="tpl" [ngTemplateOutletContext]="imageContext()" />
      } @else {
        <img
          [src]="src()"
          [alt]="alt()"
          [class]="imgClass()"
          [style]="imageStyle()"
          [attr.width]="width()"
          [attr.height]="height()"
          [attr.srcset]="srcSet()"
          [attr.sizes]="sizes()"
          [attr.loading]="loading()"
          (error)="onImageError($event)"
        />
      }
    </ng-template>
  `,
})
export class ImageComponent implements OnDestroy {
  private readonly overlayService = inject(OverlayService);

  /** Source of the image. */
  readonly src = input.required<string>();
  /** Alternative text of the image; also names the preview dialog and the fallback icon. */
  readonly alt = input('');
  /** Native `width` attribute, in pixels. */
  readonly width = input<number | null>(null, { transform: numberAttribute });
  /** Native `height` attribute, in pixels. */
  readonly height = input<number | null>(null, { transform: numberAttribute });
  /** Native `srcset` of the image. */
  readonly srcSet = input<string | null>(null);
  /** Native `sizes` of the image. */
  readonly sizes = input<string | null>(null);
  /** Native `loading` of the image; `null` (default) leaves it to the browser. */
  readonly loading = input<ImageLoading | null>(null);
  /** Classes merged into the host. */
  readonly class = input('', { alias: 'class' });
  /** Classes merged into the `<img>` and the fallback panel. */
  readonly imageClass = input('');
  /** Inline styles of the `<img>`. */
  readonly imageStyle = input<Record<string, string | number> | null>(null);

  /** Wraps the image in a button that opens a full-screen preview. */
  readonly preview = input(false, { transform: booleanAttribute });
  /** Source shown in the preview instead of `src`, e.g. a larger file. */
  readonly previewImageSrc = input<string | null>(null);
  /** `srcset` of the preview image. */
  readonly previewImageSrcSet = input<string | null>(null);
  /** `sizes` of the preview image. */
  readonly previewImageSizes = input<string | null>(null);

  /** Start of the preview button's name, followed by the `alt`. */
  readonly previewLabel = input('View larger image');
  /** Name of the preview dialog when there is no `alt`. */
  readonly previewDialogLabel = input('Image preview');
  /** Name of the preview's zoom-in button. */
  readonly zoomInLabel = input('Zoom in');
  /** Name of the preview's zoom-out button. */
  readonly zoomOutLabel = input('Zoom out');
  /** Name of the preview's rotate-left button. */
  readonly rotateLeftLabel = input('Rotate left');
  /** Name of the preview's rotate-right button. */
  readonly rotateRightLabel = input('Rotate right');
  /** Name of the preview's close button. */
  readonly closeLabel = input('Close');

  /** Emits the native `error` event when the image fails to load. */
  readonly imageError = output<Event>();
  /** Emits when the preview opens. */
  readonly opened = output<void>();
  /** Emits once the preview has closed. */
  readonly closed = output<void>();

  protected readonly imageTemplate = contentChild<TemplateRef<ImageTemplateContext>>('image');
  protected readonly indicatorTemplate = contentChild<TemplateRef<void>>('indicator');
  private readonly previewTemplate =
    contentChild<TemplateRef<ImagePreviewTemplateContext>>('preview');
  private readonly zoomInIconTemplate = contentChild<TemplateRef<void>>('zoominicon');
  private readonly zoomOutIconTemplate = contentChild<TemplateRef<void>>('zoomouticon');
  private readonly rotateLeftIconTemplate = contentChild<TemplateRef<void>>('rotatelefticon');
  private readonly rotateRightIconTemplate = contentChild<TemplateRef<void>>('rotaterighticon');
  private readonly closeIconTemplate = contentChild<TemplateRef<void>>('closeicon');

  private readonly failedUrl = signal<string | null>(null);
  protected readonly imageFailed = computed(() => this.failedUrl() === this.src());

  private handle: OverlayHandle<ImagePreviewComponent, void> | null = null;

  protected readonly hostClass = computed(() => mergeClasses('inline-block', this.class()));
  protected readonly imgClass = computed(() =>
    mergeClasses('block max-w-full rounded-[inherit]', this.imageClass()),
  );
  protected readonly fallbackClass = computed(() =>
    mergeClasses(
      'flex size-full min-h-32 min-w-32 items-center justify-center rounded-[inherit] bg-surface-100 dark:bg-surface-800',
      this.imageClass(),
    ),
  );
  protected readonly previewButtonClass =
    'group relative block cursor-zoom-in overflow-hidden rounded-[inherit] focus-visible:outline-none focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-brand-500 dark:focus-visible:ring-brand-400';
  protected readonly indicatorClass =
    'pointer-events-none absolute inset-0 flex items-center justify-center bg-surface-950/0 text-white opacity-0 transition-opacity duration-(--transition-duration-base) group-hover:bg-surface-950/40 group-hover:opacity-100 group-focus-visible:bg-surface-950/40 group-focus-visible:opacity-100';

  protected readonly previewButtonLabel = computed(() =>
    this.alt() ? `${this.previewLabel()}, ${this.alt()}` : this.previewLabel(),
  );
  /** `null` (decorative) when there is no `alt` to carry over; otherwise what failed to load. */
  protected readonly brokenImageLabel = computed(() =>
    this.alt() ? `Image failed to load: ${this.alt()}` : null,
  );
  protected readonly imageContext = computed<ImageTemplateContext>(() => ({
    $implicit: this.src(),
    src: this.src(),
    alt: this.alt(),
    errorCallback: (event: Event) => this.onImageError(event),
  }));

  protected onImageError(event: Event): void {
    this.failedUrl.set(this.src());
    this.imageError.emit(event);
  }

  protected openPreview(): void {
    if (this.handle) {
      return;
    }
    const handle = this.overlayService.openGlobal<ImagePreviewComponent, void>(
      ImagePreviewComponent,
      { panelClass: [] },
    );
    this.handle = handle;
    const ref = handle.componentRef;
    ref.setInput('src', this.previewImageSrc() ?? this.src());
    ref.setInput('srcSet', this.previewImageSrcSet());
    ref.setInput('sizes', this.previewImageSizes());
    ref.setInput('alt', this.alt());
    ref.setInput('dialogLabel', this.previewDialogLabel());
    ref.setInput('zoomInLabel', this.zoomInLabel());
    ref.setInput('zoomOutLabel', this.zoomOutLabel());
    ref.setInput('rotateLeftLabel', this.rotateLeftLabel());
    ref.setInput('rotateRightLabel', this.rotateRightLabel());
    ref.setInput('closeLabel', this.closeLabel());
    ref.setInput('previewTemplate', this.previewTemplate() ?? null);
    ref.setInput('zoomInIconTemplate', this.zoomInIconTemplate() ?? null);
    ref.setInput('zoomOutIconTemplate', this.zoomOutIconTemplate() ?? null);
    ref.setInput('rotateLeftIconTemplate', this.rotateLeftIconTemplate() ?? null);
    ref.setInput('rotateRightIconTemplate', this.rotateRightIconTemplate() ?? null);
    ref.setInput('closeIconTemplate', this.closeIconTemplate() ?? null);
    ref.instance.closeRequested.subscribe(() => handle.close());
    handle.closed$.subscribe(() => {
      this.handle = null;
      this.closed.emit();
    });
    this.opened.emit();
  }

  ngOnDestroy(): void {
    this.handle?.close();
  }
}
