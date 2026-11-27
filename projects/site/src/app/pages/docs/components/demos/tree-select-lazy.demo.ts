import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TreeSelectComponent, type TreeNode } from '@medra.dev/ui';

@Component({
  selector: 'app-tree-select-lazy-demo',
  imports: [FormsModule, TreeSelectComponent],
  templateUrl: './tree-select-lazy.demo.html',
})
export class TreeSelectLazyDemo {
  protected readonly nodes = signal<TreeNode[]>([
    { label: 'Remote Rack', leaf: false, expanded: false },
  ]);

  protected selectedNode: TreeNode | null = null;

  protected onNodeExpand(node: TreeNode): void {
    if (node.children?.length) {
      return;
    }
    this.nodes.update((items) =>
      items.map((item) =>
        item === node
          ? { ...item, expanded: true, children: [{ label: 'Lazy Bin 1' }, { label: 'Lazy Bin 2' }] }
          : item,
      ),
    );
  }
}
