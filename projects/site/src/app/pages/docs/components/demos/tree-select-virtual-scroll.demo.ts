import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TreeSelectComponent, type TreeNode } from '@medra.dev/ui';

@Component({
  selector: 'app-tree-select-virtual-scroll-demo',
  imports: [FormsModule, TreeSelectComponent],
  templateUrl: './tree-select-virtual-scroll.demo.html',
})
export class TreeSelectVirtualScrollDemo {
  protected readonly items: TreeNode[] = Array.from({ length: 120 }, (_, i) => ({
    label: `Location ${i + 1}`,
  }));

  protected selectedItem: TreeNode | null = null;
}
