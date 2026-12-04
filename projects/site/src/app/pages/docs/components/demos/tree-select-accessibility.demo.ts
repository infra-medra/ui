import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TreeSelectComponent, type TreeNode } from '@medra.dev/ui';

@Component({
  selector: 'app-tree-select-accessibility-demo',
  imports: [FormsModule, TreeSelectComponent],
  templateUrl: './tree-select-accessibility.demo.html',
})
export class TreeSelectAccessibilityDemo {
  protected readonly bins: TreeNode[] = [
    {
      label: 'Warehouse A',
      children: [{ label: 'Bin 12' }, { label: 'Bin 13' }],
    },
  ];

  protected selectedBin: TreeNode | null = null;
}
