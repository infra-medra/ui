import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TreeSelectComponent, type TreeNode } from '@medra.dev/ui';

@Component({
  selector: 'app-tree-select-disabled-demo',
  imports: [FormsModule, TreeSelectComponent],
  templateUrl: './tree-select-disabled.demo.html',
})
export class TreeSelectDisabledDemo {
  protected readonly bins: TreeNode[] = [
    {
      label: 'Warehouse A',
      children: [{ label: 'Bin 12' }],
    },
  ];

  protected selectedBin: TreeNode | null = null;
}
