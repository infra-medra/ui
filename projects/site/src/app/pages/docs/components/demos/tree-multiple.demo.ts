import { Component } from '@angular/core';
import { TreeComponent, type TreeNode } from '@medra.dev/ui';

@Component({
  selector: 'app-tree-multiple-demo',
  imports: [TreeComponent],
  templateUrl: './tree-multiple.demo.html',
})
export class TreeMultipleDemo {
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
