import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TreeSelectComponent, type TreeNode } from '@medra.dev/ui';

@Component({
  selector: 'app-tree-select-sizes-demo',
  imports: [FormsModule, TreeSelectComponent],
  templateUrl: './tree-select-sizes.demo.html',
})
export class TreeSelectSizesDemo {
  protected readonly bins: TreeNode[] = [
    {
      label: 'Warehouse A',
      children: [
        { label: 'Aisle 1', children: [{ label: 'Bin 12' }, { label: 'Bin 13' }] },
      ],
    },
  ];

  protected smallValue: TreeNode | null = null;
  protected defaultValue: TreeNode | null = null;
  protected largeValue: TreeNode | null = null;
}
