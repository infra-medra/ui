import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IftaLabelComponent, IftaLabelTextDirective, TreeSelectComponent, type TreeNode } from '@medra.dev/ui';

@Component({
  selector: 'app-tree-select-ifta-label-demo',
  imports: [FormsModule, TreeSelectComponent, IftaLabelComponent, IftaLabelTextDirective],
  templateUrl: './tree-select-ifta-label.demo.html',
})
export class TreeSelectIftaLabelDemo {
  protected readonly bins: TreeNode[] = [
    {
      label: 'Warehouse A',
      children: [{ label: 'Bin 12' }, { label: 'Bin 13' }],
    },
  ];

  protected selectedBin: TreeNode | null = null;
}
