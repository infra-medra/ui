import { Component } from '@angular/core';
import { TreeComponent, type TreeNode } from '@medra.dev/ui';

@Component({
  selector: 'app-tree-checkbox-demo',
  imports: [TreeComponent],
  templateUrl: './tree-checkbox.demo.html',
})
export class TreeCheckboxDemo {
  protected readonly nodes: TreeNode[] = [
    {
      label: 'Design tools',
      children: [{ label: 'Figma' }, { label: 'Sketch' }],
    },
    {
      label: 'Development tools',
      children: [{ label: 'VS Code' }, { label: 'Docker Desktop' }],
    },
  ];

  protected selectedNodes: TreeNode[] = [];
}
