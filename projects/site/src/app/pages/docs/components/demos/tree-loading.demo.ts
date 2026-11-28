import { Component } from '@angular/core';
import { TreeComponent, type TreeNode } from '@medra.dev/ui';

@Component({
  selector: 'app-tree-loading-demo',
  imports: [TreeComponent],
  templateUrl: './tree-loading.demo.html',
})
export class TreeLoadingDemo {
  protected readonly nodes: TreeNode[] = [
    {
      label: 'Design tools',
      children: [{ label: 'Figma' }, { label: 'Sketch' }],
    },
  ];
}
