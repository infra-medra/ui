import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ButtonDirective, TreeSelectComponent, type TreeNode } from '@medra.dev/ui';

@Component({
  selector: 'app-tree-select-template-driven-demo',
  imports: [FormsModule, TreeSelectComponent, ButtonDirective],
  templateUrl: './tree-select-template-driven.demo.html',
})
export class TreeSelectTemplateDrivenDemo {
  protected readonly bins: TreeNode[] = [
    {
      label: 'Warehouse A',
      children: [{ label: 'Bin 12' }, { label: 'Bin 13' }],
    },
  ];

  protected selectedBin: TreeNode | null = null;
}
