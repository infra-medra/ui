import { Component, signal } from '@angular/core';
import { TreeComponent, type TreeNode } from '@medra.dev/ui';

@Component({
  selector: 'app-tree-lazy-demo',
  imports: [TreeComponent],
  templateUrl: './tree-lazy.demo.html',
})
export class TreeLazyDemo {
  protected readonly nodes = signal<TreeNode[]>([
    { label: 'Remote Folder', leaf: false, expanded: false },
  ]);

  protected onNodeExpand(node: TreeNode): void {
    if (node.children?.length) {
      return;
    }
    this.nodes.update((items) =>
      items.map((item) =>
        item === node
          ? { ...item, expanded: true, children: [{ label: 'Remote Child 1' }, { label: 'Remote Child 2' }] }
          : item,
      ),
    );
  }
}
