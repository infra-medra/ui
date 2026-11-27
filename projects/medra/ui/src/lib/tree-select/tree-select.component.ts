import { NgTemplateOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  OnDestroy,
  TemplateRef,
  booleanAttribute,
  computed,
  contentChild,
  effect,
  forwardRef,
  inject,
  input,
  numberAttribute,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { IconComponent } from '../icon/icon.component';
import { FieldVariant } from '../input-text/input-text.styles';
import { OverlayHandle, OverlayService } from '../overlay/overlay.service';
import { SELECT_PANEL_CLASS, SelectSize, selectTriggerVariants } from '../select/select.styles';
import { TreeNode, TreeSelectionMode } from '../tree/tree.types';
import { mergeClasses } from '../utils/merge-classes';
import { TreeSelectPanelComponent } from './tree-select-panel.component';

export type TreeSelectValue = TreeNode | readonly TreeNode[] | null;

/**
 * TreeSelect primitive (Tier 4): a `Select`-style combobox trigger
 * opening `TreeSelectPanelComponent` (`TreeComponent` in a connected overlay).
 * Supports single, multiple, and checkbox selection modes, `filled` variant,
 * `fluid` layout, custom templates (`#value`, `#header`, `#footer`, `#empty`),
 * virtual scrolling, and lazy node expansion via `nodeExpand`.
 */
@Component({
  selector: 'med-tree-select',
  standalone: true,
  imports: [NgTemplateOutlet, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'inline-block w-full', '[class.med-tree-select-fluid]': 'fluid()' },
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => TreeSelectComponent),
      multi: true,
    },
  ],
  template: `
    <div
      #trigger
      role="combobox"
      [attr.tabindex]="isDisabled() ? -1 : 0"
      aria-haspopup="tree"
      [attr.aria-expanded]="isOpen()"
      [attr.aria-disabled]="isDisabled() ? 'true' : null"
      [attr.aria-invalid]="invalid() ? 'true' : null"
      [class]="triggerClass()"
      (click)="onTriggerClick()"
      (keydown)="onTriggerKeydown($event)"
      (blur)="onTouched()"
    >
      @if (valueTemplate(); as tpl) {
        <span class="min-w-0 flex-1 truncate">
          <ng-container [ngTemplateOutlet]="tpl" [ngTemplateOutletContext]="{ $implicit: value() }" />
        </span>
      } @else if (hasValue()) {
        @if (display() === 'chip' && selectionMode() !== 'single') {
          <span class="flex min-w-0 flex-1 flex-wrap items-center gap-1">
            @for (node of selectedNodes(); track node) {
              <span
                data-slot="chip"
                class="inline-flex items-center rounded-sm bg-surface-100 px-1.5 py-0.5 text-xs font-medium text-surface-700 dark:bg-surface-800 dark:text-surface-200"
              >
                {{ node.label }}
              </span>
            }
          </span>
        } @else {
          <span class="truncate">{{ displayLabel() }}</span>
        }
      } @else {
        <span class="truncate text-surface-400 dark:text-surface-500">{{ placeholder() }}</span>
      }
      <span class="flex shrink-0 items-center gap-1">
        @if (showClear() && hasValue() && !isDisabled()) {
          <button
            type="button"
            class="inline-flex items-center justify-center rounded-sm p-0.5 text-surface-400 hover:text-surface-600 dark:hover:text-surface-300"
            [attr.aria-label]="clearLabel()"
            (click)="clear($event)"
          >
            <med-icon name="x-mark" variant="mini" class="size-3.5" />
          </button>
        }
        <med-icon name="chevron-down" variant="mini" class="size-4 text-surface-400" />
      </span>
    </div>
  `,
})
export class TreeSelectComponent implements ControlValueAccessor, OnDestroy {
  private readonly overlayService = inject(OverlayService);

  readonly options = input<readonly TreeNode[]>([]);
  readonly size = input<SelectSize>('default');
  readonly variant = input<FieldVariant>('outlined');
  readonly fluid = input(false, { transform: booleanAttribute });
  readonly selectionMode = input<Exclude<TreeSelectionMode, null>>('single');
  readonly display = input<'comma' | 'chip'>('comma');
  readonly invalid = input(false, { transform: booleanAttribute });
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly placeholder = input('Select an item');
  readonly filterable = input(false, { transform: booleanAttribute });
  readonly filterPlaceholder = input('Search');
  readonly showClear = input(false, { transform: booleanAttribute });
  readonly clearLabel = input('Clear');
  readonly loading = input(false, { transform: booleanAttribute });
  readonly loadingLabel = input('Loading...');
  readonly virtualScroll = input(false, { transform: booleanAttribute });
  readonly virtualScrollItemSize = input(36, { transform: numberAttribute });
  readonly class = input('', { alias: 'class' });

  readonly valueTemplate = contentChild<TemplateRef<{ $implicit: TreeSelectValue }>>('value');
  readonly headerTemplate = contentChild<TemplateRef<void>>('header');
  readonly footerTemplate = contentChild<TemplateRef<void>>('footer');
  readonly emptyTemplate = contentChild<TemplateRef<void>>('empty');

  readonly nodeExpand = output<TreeNode>();

  protected readonly value = signal<TreeSelectValue>(null);
  private readonly formsDisabled = signal(false);
  protected readonly isDisabled = computed(() => this.disabled() || this.formsDisabled());
  protected readonly isOpen = signal(false);
  protected readonly selectedNodes = computed<readonly TreeNode[]>(() => {
    const current = this.value();
    if (Array.isArray(current)) {
      return current;
    }
    return current ? [current as TreeNode] : [];
  });
  protected readonly hasValue = computed(() => this.selectedNodes().length > 0);
  protected readonly displayLabel = computed(() => {
    const labels = this.selectedNodes().map((node) => node.label);
    return labels.length > 0 ? labels.join(', ') : null;
  });

  private readonly triggerRef = viewChild.required<ElementRef<HTMLElement>>('trigger');
  private readonly openHandle = signal<OverlayHandle<TreeSelectPanelComponent, void> | null>(null);

  private onChange: (value: TreeSelectValue) => void = () => {};
  protected onTouched: () => void = () => {};

  protected readonly triggerClass = computed(() =>
    mergeClasses(selectTriggerVariants({ size: this.size(), invalid: this.invalid(), variant: this.variant() }), this.class()),
  );

  constructor() {
    effect(() => {
      const handle = this.openHandle();
      if (!handle) {
        return;
      }
      handle.componentRef.setInput('options', this.options());
      handle.componentRef.setInput('selectionMode', this.selectionMode());
      handle.componentRef.setInput('selection', this.value());
      handle.componentRef.setInput('filterable', this.filterable());
      handle.componentRef.setInput('filterPlaceholder', this.filterPlaceholder());
      handle.componentRef.setInput('loading', this.loading());
      handle.componentRef.setInput('loadingLabel', this.loadingLabel());
      handle.componentRef.setInput('virtualScroll', this.virtualScroll());
      handle.componentRef.setInput('virtualScrollItemSize', this.virtualScrollItemSize());
      handle.componentRef.setInput('headerTemplate', this.headerTemplate() ?? null);
      handle.componentRef.setInput('footerTemplate', this.footerTemplate() ?? null);
      handle.componentRef.setInput('emptyTemplate', this.emptyTemplate() ?? null);
    });
  }

  protected onTriggerClick(): void {
    if (!this.isDisabled()) {
      this.toggle();
    }
  }

  protected onTriggerKeydown(event: KeyboardEvent): void {
    if (this.isDisabled()) {
      return;
    }
    switch (event.key) {
      case 'ArrowDown':
      case 'ArrowUp':
      case 'Enter':
      case ' ':
        event.preventDefault();
        this.open();
        break;
    }
  }

  protected clear(event: Event): void {
    event.stopPropagation();
    this.value.set(null);
    this.onChange(null);
  }

  ngOnDestroy(): void {
    this.openHandle()?.close();
  }

  private toggle(): void {
    const handle = this.openHandle();
    if (handle) {
      handle.close();
    } else {
      this.open();
    }
  }

  private open(): void {
    if (this.isOpen()) {
      return;
    }
    this.isOpen.set(true);

    const handle = this.overlayService.openConnected<TreeSelectPanelComponent, void>(this.triggerRef().nativeElement, TreeSelectPanelComponent, {
      panelClass: SELECT_PANEL_CLASS,
    });
    handle.overlayRef.overlayElement.style.minWidth = `${this.triggerRef().nativeElement.offsetWidth}px`;
    this.openHandle.set(handle);

    handle.componentRef.instance.selectionUpdated.subscribe((selection: TreeSelectValue) => {
      this.onTouched();
      if (this.selectionMode() === 'single') {
        const single = Array.isArray(selection) ? (selection[0] ?? null) : selection;
        this.value.set(single);
        this.onChange(single);
        handle.close();
      } else {
        const multi = Array.isArray(selection) ? selection : selection ? [selection as TreeNode] : [];
        this.value.set(multi);
        this.onChange(multi);
      }
    });

    handle.componentRef.instance.nodeExpand.subscribe((node: TreeNode) => {
      this.nodeExpand.emit(node);
    });

    handle.closed$.subscribe(() => {
      this.isOpen.set(false);
      this.openHandle.set(null);
    });
  }

  writeValue(value: TreeSelectValue | undefined): void {
    this.value.set(value ?? null);
  }

  registerOnChange(fn: (value: TreeSelectValue) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.formsDisabled.set(isDisabled);
  }
}
