import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, TemplateRef, input, output } from '@angular/core';
import { IconComponent } from '../icon/icon.component';
import { TreeComponent } from '../tree/tree.component';
import { TreeNode, TreeSelectionMode } from '../tree/tree.types';

/**
 * Internal overlay content for TreeSelect (not part of the public API —
 * consumers only ever see `<med-tree-select>`). Wraps `TreeComponent` and
 * forwards selection, expansion, virtualization, and template slots.
 */
@Component({
  selector: 'med-tree-select-panel',
  standalone: true,
  imports: [NgTemplateOutlet, TreeComponent, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block w-full' },
  template: `
    @if (headerTemplate(); as header) {
      <div class="border-b border-surface-200 px-3 py-2 dark:border-surface-700">
        <ng-container [ngTemplateOutlet]="header" />
      </div>
    }
    @if (loading()) {
      <div class="flex items-center gap-2 px-3 py-4 text-sm text-surface-400 dark:text-surface-500">
        <med-icon name="arrow-path" variant="mini" class="size-4 shrink-0 animate-spin" />
        <span>{{ loadingLabel() }}</span>
      </div>
    } @else if (options().length === 0 && emptyTemplate(); as empty) {
      <div class="px-3 py-4">
        <ng-container [ngTemplateOutlet]="empty" />
      </div>
    } @else {
      <med-tree
        [value]="options()"
        [selectionMode]="selectionMode()"
        [selection]="selection()"
        [filterable]="filterable()"
        [filterPlaceholder]="filterPlaceholder()"
        [virtualScroll]="virtualScroll()"
        [virtualScrollItemSize]="virtualScrollItemSize()"
        [class]="virtualScroll() ? 'p-1' : 'max-h-72 overflow-y-auto p-1'"
        (selectionChange)="selectionUpdated.emit($event)"
        (nodeExpand)="nodeExpand.emit($event)"
      />
    }
    @if (footerTemplate(); as footer) {
      <div class="border-t border-surface-200 px-3 py-2 dark:border-surface-700">
        <ng-container [ngTemplateOutlet]="footer" />
      </div>
    }
  `,
})
export class TreeSelectPanelComponent {
  readonly options = input<readonly TreeNode[]>([]);
  readonly selectionMode = input<Exclude<TreeSelectionMode, null>>('single');
  readonly selection = input<TreeNode | readonly TreeNode[] | null>(null);
  readonly filterable = input(false);
  readonly filterPlaceholder = input('Search');
  readonly loading = input(false);
  readonly loadingLabel = input('Loading...');
  readonly virtualScroll = input(false);
  readonly virtualScrollItemSize = input(36);
  readonly headerTemplate = input<TemplateRef<void> | null>(null);
  readonly footerTemplate = input<TemplateRef<void> | null>(null);
  readonly emptyTemplate = input<TemplateRef<void> | null>(null);

  readonly selectionUpdated = output<TreeNode | readonly TreeNode[] | null>();
  readonly nodeExpand = output<TreeNode>();
}
