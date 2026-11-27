import { Component } from '@angular/core';
import { TreeComponent, type TreeNode } from '@medra.dev/ui';

@Component({
  selector: 'app-tree-filter-demo',
  imports: [TreeComponent],
  templateUrl: './tree-filter.demo.html',
})
export class TreeFilterDemo {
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
}
