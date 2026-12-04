import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TreeSelectComponent, type TreeNode } from '@medra.dev/ui';

@Component({
  selector: 'app-tree-select-multiple-demo',
  imports: [FormsModule, TreeSelectComponent],
  templateUrl: './tree-select-multiple.demo.html',
})
export class TreeSelectMultipleDemo {
  protected readonly bins: TreeNode[] = [
    {
      label: 'Warehouse A',
      children: [{ label: 'Bin 12' }, { label: 'Bin 13' }],
    },
    {
      label: 'Warehouse B',
      children: [{ label: 'Bin 1' }],
    },
  ];

  protected selectedBins: TreeNode[] = [];
}
