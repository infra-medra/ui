import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FloatLabelComponent, FloatLabelTextDirective, TreeSelectComponent, type TreeNode } from '@medra.dev/ui';

@Component({
  selector: 'app-tree-select-float-label-demo',
  imports: [FormsModule, TreeSelectComponent, FloatLabelComponent, FloatLabelTextDirective],
  templateUrl: './tree-select-float-label.demo.html',
})
export class TreeSelectFloatLabelDemo {
  protected readonly bins: TreeNode[] = [
    {
      label: 'Warehouse A',
      children: [{ label: 'Bin 12' }, { label: 'Bin 13' }],
    },
  ];

  protected selectedBin: TreeNode | null = null;
}
