import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  PLATFORM_ID,
  booleanAttribute,
  computed,
  contentChildren,
  effect,
  inject,
  input,
  model,
  numberAttribute,
  output,
} from '@angular/core';
import { mergeClasses } from '../utils/merge-classes';
import { SplitterGutterComponent } from './splitter-gutter.component';
import { SplitterPanelComponent } from './splitter-panel.component';
import { SplitterGutterLike, SplitterHost } from './splitter.tokens';
import { SplitterOrientation } from './splitter.types';

export type SplitterStateStorage = 'session' | 'local';

export interface SplitterResizeStartEvent {
  readonly originalEvent: PointerEvent;
  readonly sizes: readonly number[];
}

export interface SplitterResizeEndEvent {
  readonly sizes: readonly number[];
}

/** Payload of `resizeMove`: the panel sizes, in percent, after a drag move or a gutter key. */
export interface SplitterResizeMoveEvent {
  readonly sizes: readonly number[];
}

/** Payload of `panelCollapse`: the panel's index and whether it is now collapsed. */
export interface SplitterPanelCollapseEvent {
  readonly index: number;
  readonly collapsed: boolean;
}

/** `step` falls back to 1 for anything but a positive, finite number. */
function toStep(value: unknown): number {
  const step = numberAttribute(value, 1);
  return Number.isFinite(step) && step > 0 ? step : 1;
}

interface DragState {
  readonly gutterIndex: number;
  readonly startPointerPos: number;
  readonly startSizes: readonly number[];
  readonly containerSize: number;
}

/**
 * Splitter primitive (Tier 3): resizable panels. Panels and gutters are both
 * declared in the consumer's template, alternating:
 * `<med-splitter><med-splitter-panel>A</med-splitter-panel><med-splitter-gutter />
 * <med-splitter-panel>B</med-splitter-panel></med-splitter>`. Gutters are not
 * inserted automatically, since a generated element cannot be spliced between
 * projected children.
 *
 * **Layout and sizes**: the host is the flex container (`flex-row` or `flex-col`
 * per `orientation`), so the consumer sizes it (e.g. `class="h-96"`). `sizes`
 * holds one percentage per panel; leave it `null` for an equal split. It is a
 * two-way `model()` that follows every drag, key and collapse. Each panel's
 * `minSize` and `maxSize` clamp every change.
 *
 * **Gutters**: each gutter is a WAI-ARIA Window Splitter `separator`: its
 * `aria-orientation` is that of the separator line (`vertical` between
 * side-by-side panels), `aria-valuenow` is the size of the panel before it, and
 * `aria-controls` references that panel. The arrow keys of the layout's axis move
 * it by `step` percent, Home and End move it to that panel's limits, and a
 * double-click collapses a `collapsible` neighbor to 0% and restores it.
 * `disabled` here, or on a gutter, takes gutters out of the Tab order and makes
 * them ignore input.
 *
 * **Events and state**: `resizeStart` and `resizeEnd` bracket a pointer drag,
 * `resizeMove` emits the sizes after every drag move or key that changes them,
 * and `panelCollapse` reports each collapse and restore. With `stateKey`, the
 * sizes are saved to `sessionStorage` (or `localStorage` with
 * `stateStorage="local"`) at the end of a drag and restored on creation.
 *
 * **Nesting**: a `med-splitter` can sit inside a `med-splitter-panel` of another
 * one, usually with the other `orientation`. Each gutter reaches the nearest
 * splitter through dependency injection and each splitter only queries its own
 * direct panels and gutters, so every level sizes, resizes and persists its own
 * panels independently.
 */
@Component({
  selector: 'med-splitter',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class]': 'hostClass()' },
  providers: [{ provide: SplitterHost, useExisting: SplitterComponent }],
  template: `<ng-content />`,
})
export class SplitterComponent implements SplitterHost {
  private readonly document = inject(DOCUMENT);
  private readonly elementRef = inject(ElementRef<HTMLElement>);
  private readonly platformId = inject(PLATFORM_ID);

  /** `horizontal` lays panels side by side; `vertical` stacks them. */
  readonly orientation = input<SplitterOrientation>('horizontal');
  /** One percentage per panel; `null` splits them equally. */
  readonly sizes = model<readonly number[] | null>(null);
  /** Storage key under which the sizes are saved and restored. */
  readonly stateKey = input<string | null>(null);
  /** Where `stateKey` saves the sizes: `sessionStorage` or `localStorage`. */
  readonly stateStorage = input<SplitterStateStorage>('session');
  /** Classes merged into the splitter host. */
  readonly class = input('', { alias: 'class' });
  /** Percentage an arrow key moves a gutter. */
  readonly step = input(1, { transform: toStep });
  /** Disables every gutter: no focus, drag, keys or double-click. */
  readonly disabled = input(false, { transform: booleanAttribute });

  /** Emits when a pointer drag on a gutter starts. */
  readonly resizeStart = output<SplitterResizeStartEvent>();
  /** Emits the final sizes when a pointer drag ends. */
  readonly resizeEnd = output<SplitterResizeEndEvent>();
  /** Emits the sizes each time a drag move or a gutter key changes them. */
  readonly resizeMove = output<SplitterResizeMoveEvent>();
  /** Emits when a gutter double-click collapses or restores a `collapsible` panel. */
  readonly panelCollapse = output<SplitterPanelCollapseEvent>();

  protected readonly panels = contentChildren(SplitterPanelComponent);
  protected readonly gutters = contentChildren(SplitterGutterComponent);

  private dragState: DragState | null = null;
  /** Pre-collapse size of a collapsed panel, keyed by panel index — restored on the next double-click. */
  private readonly collapsedSizes = new Map<number, number>();
  private restoredKey: string | null = null;

  protected readonly hostClass = computed(() =>
    mergeClasses(
      'flex overflow-hidden',
      this.orientation() === 'horizontal' ? 'flex-row' : 'flex-col',
      this.class(),
    ),
  );

  /** Falls back to an equal split whenever `sizes()` is unset or its length doesn't match the current panel count. */
  private readonly resolvedSizes = computed<readonly number[]>(() => {
    const panels = this.panels();
    const explicit = this.sizes();
    if (explicit && explicit.length === panels.length) {
      return explicit;
    }
    return panels.map(() => (panels.length === 0 ? 0 : 100 / panels.length));
  });

  constructor() {
    effect(() => {
      const key = this.stateKey();
      const panels = this.panels();
      if (!key || panels.length === 0 || this.restoredKey === key) {
        return;
      }
      this.restoredKey = key;
      const saved = this.readStoredSizes(key);
      if (saved && saved.length === panels.length) {
        this.sizes.set(saved);
      }
    });
    effect(() => {
      const sizes = this.resolvedSizes();
      this.panels().forEach((panel, i) => panel.flexBasis.set(`${sizes[i] ?? 0}%`));
    });
    effect(() => {
      const sizes = this.resolvedSizes();
      const orientation = this.orientation();
      const disabled = this.disabled();
      const panels = this.panels();
      this.gutters().forEach((gutter, i) => {
        gutter.orientation.set(orientation);
        gutter.valueNow.set(sizes[i] ?? 0);
        gutter.controls.set(panels[i]?.id() ?? null);
        gutter.hostDisabled.set(disabled);
      });
    });
  }

  startResize(gutter: SplitterGutterLike, event: PointerEvent): void {
    const gutterIndex = this.gutters().indexOf(gutter as SplitterGutterComponent);
    if (gutterIndex === -1) {
      return;
    }
    const rect = this.elementRef.nativeElement.getBoundingClientRect();
    const containerSize = this.orientation() === 'horizontal' ? rect.width : rect.height;
    if (containerSize === 0) {
      return;
    }
    const startSizes = this.resolvedSizes();
    this.dragState = {
      gutterIndex,
      startPointerPos: this.pointerPosition(event),
      startSizes,
      containerSize,
    };
    this.resizeStart.emit({ originalEvent: event, sizes: startSizes });
  }

  continueResize(gutter: SplitterGutterLike, event: PointerEvent): void {
    const drag = this.dragState;
    if (!drag || this.gutters()[drag.gutterIndex] !== gutter) {
      return;
    }
    const deltaPx = this.pointerPosition(event) - drag.startPointerPos;
    const deltaPercent = (deltaPx / drag.containerSize) * 100;
    this.applyDelta(drag.gutterIndex, drag.startSizes, deltaPercent);
  }

  endResize(_gutter: SplitterGutterLike): void {
    const wasDragging = this.dragState !== null;
    this.dragState = null;
    if (wasDragging) {
      const sizes = this.resolvedSizes();
      this.persistSizes(sizes);
      this.resizeEnd.emit({ sizes });
    }
  }

  stepResize(gutter: SplitterGutterLike, deltaPercent: number): void {
    const gutterIndex = this.gutters().indexOf(gutter as SplitterGutterComponent);
    if (gutterIndex === -1) {
      return;
    }
    this.applyDelta(gutterIndex, this.resolvedSizes(), deltaPercent * this.step());
  }

  jumpResize(gutter: SplitterGutterLike, edge: 'min' | 'max'): void {
    const gutterIndex = this.gutters().indexOf(gutter as SplitterGutterComponent);
    if (gutterIndex === -1) {
      return;
    }
    // A full-width delta, clamped by `applyDelta` to the first limit either panel reaches.
    this.applyDelta(gutterIndex, this.resolvedSizes(), edge === 'min' ? -100 : 100);
  }

  /**
   * Moves `deltaPercent` from the panel after the gutter to the panel before it (or back, if
   * negative), clamped so a move never takes either panel past its `minSize`/`maxSize`. A panel
   * already outside its limits, such as one collapsed to 0%, is left there rather than pushed back
   * inside. Sets and emits the new sizes only when they differ from the current ones.
   */
  private applyDelta(
    gutterIndex: number,
    baseSizes: readonly number[],
    deltaPercent: number,
  ): void {
    const panels = this.panels();
    const before = baseSizes[gutterIndex];
    const after = baseSizes[gutterIndex + 1];
    if (before === undefined || after === undefined) {
      return;
    }
    const beforeMin = panels[gutterIndex]?.minSize() ?? 0;
    const beforeMax = panels[gutterIndex]?.maxSize() ?? 100;
    const afterMin = panels[gutterIndex + 1]?.minSize() ?? 0;
    const afterMax = panels[gutterIndex + 1]?.maxSize() ?? 100;
    // The bounds never cross 0, so a panel already outside its limits (e.g. collapsed to 0%)
    // is not pushed back inside them by a move in the other direction.
    const deltaLowerBound = Math.min(0, Math.max(beforeMin - before, after - afterMax));
    const deltaUpperBound = Math.max(0, Math.min(after - afterMin, beforeMax - before));
    const clampedDelta = Math.max(deltaLowerBound, Math.min(deltaUpperBound, deltaPercent));
    const next = baseSizes.map((size, i) =>
      i === gutterIndex ? size + clampedDelta : i === gutterIndex + 1 ? size - clampedDelta : size,
    );
    // Compared with the current sizes, not `baseSizes` (a drag's start sizes), so moves held past
    // a limit emit nothing and a drag back to its start pixel restores the start sizes.
    const current = this.resolvedSizes();
    if (next.every((size, i) => size === current[i])) {
      return;
    }
    this.sizes.set(next);
    this.resizeMove.emit({ sizes: next });
  }

  toggleCollapse(gutter: SplitterGutterLike): void {
    const gutterIndex = this.gutters().indexOf(gutter as SplitterGutterComponent);
    if (gutterIndex === -1) {
      return;
    }
    const panels = this.panels();
    if (panels[gutterIndex]?.collapsible()) {
      this.togglePanelCollapse(gutterIndex, gutterIndex + 1);
    } else if (panels[gutterIndex + 1]?.collapsible()) {
      this.togglePanelCollapse(gutterIndex + 1, gutterIndex);
    }
  }

  /** Collapses `panelIndex` to 0%, giving its space to `neighborIndex` — or, if already collapsed, restores it (taking the space back from `neighborIndex`, down to its own `minSize`). */
  private togglePanelCollapse(panelIndex: number, neighborIndex: number): void {
    const sizes = this.resolvedSizes();
    const panels = this.panels();
    const currentSize = sizes[panelIndex] ?? 0;

    if (currentSize > 0) {
      this.collapsedSizes.set(panelIndex, currentSize);
      this.sizes.set(
        sizes.map((size, i) =>
          i === panelIndex ? 0 : i === neighborIndex ? size + currentSize : size,
        ),
      );
      this.panelCollapse.emit({ index: panelIndex, collapsed: true });
      return;
    }

    const restoreSize = this.collapsedSizes.get(panelIndex) ?? panels[panelIndex]?.minSize() ?? 0;
    const neighborMin = panels[neighborIndex]?.minSize() ?? 0;
    const takeable = Math.max(0, Math.min(restoreSize, (sizes[neighborIndex] ?? 0) - neighborMin));
    if (takeable === 0) {
      // No room to restore: the panel stays collapsed and keeps the size to restore later.
      return;
    }
    this.sizes.set(
      sizes.map((size, i) =>
        i === panelIndex ? takeable : i === neighborIndex ? size - takeable : size,
      ),
    );
    this.collapsedSizes.delete(panelIndex);
    this.panelCollapse.emit({ index: panelIndex, collapsed: false });
  }

  private pointerPosition(event: PointerEvent): number {
    return this.orientation() === 'horizontal' ? event.clientX : event.clientY;
  }

  private getStorage(): Storage | null {
    if (!isPlatformBrowser(this.platformId)) {
      return null;
    }
    try {
      const view = this.document.defaultView;
      if (!view) {
        return null;
      }
      return this.stateStorage() === 'local' ? view.localStorage : view.sessionStorage;
    } catch {
      return null;
    }
  }

  private readStoredSizes(key: string): readonly number[] | null {
    const storage = this.getStorage();
    if (!storage) {
      return null;
    }
    try {
      const raw = storage.getItem(key);
      if (!raw) {
        return null;
      }
      const parsed: unknown = JSON.parse(raw);
      if (
        Array.isArray(parsed) &&
        parsed.every((n) => typeof n === 'number' && Number.isFinite(n))
      ) {
        return parsed;
      }
    } catch {
      return null;
    }
    return null;
  }

  private persistSizes(sizes: readonly number[]): void {
    const key = this.stateKey();
    const storage = key ? this.getStorage() : null;
    if (!key || !storage) {
      return;
    }
    try {
      storage.setItem(key, JSON.stringify(sizes));
    } catch {
      // Ignore quota / security errors in restricted storage environments.
    }
  }
}
