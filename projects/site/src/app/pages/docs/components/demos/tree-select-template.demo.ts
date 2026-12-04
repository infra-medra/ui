import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TreeSelectComponent, type TreeNode } from '@medra.dev/ui';

@Component({
  selector: 'app-tree-select-template-demo',
  imports: [FormsModule, TreeSelectComponent],
  templateUrl: './tree-select-template.demo.html',
})
export class TreeSelectTemplateDemo {
  protected readonly bins: TreeNode[] = [
    {
      label: 'Warehouse A',
      children: [{ label: 'Bin 12' }, { label: 'Bin 13' }],
    },
  ];

  protected selectedBin: TreeNode | null = null;
}
