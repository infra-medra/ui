import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TreeSelectComponent, type TreeNode } from '@medra.dev/ui';

@Component({
  selector: 'app-tree-select-checkbox-demo',
  imports: [FormsModule, TreeSelectComponent],
  templateUrl: './tree-select-checkbox.demo.html',
})
export class TreeSelectCheckboxDemo {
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
