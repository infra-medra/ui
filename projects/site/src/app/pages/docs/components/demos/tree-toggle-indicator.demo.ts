import { Component } from '@angular/core';
import { IconComponent, TreeComponent, type TreeNode } from '@medra.dev/ui';

@Component({
  selector: 'app-tree-toggle-indicator-demo',
  imports: [TreeComponent, IconComponent],
  templateUrl: './tree-toggle-indicator.demo.html',
})
export class TreeToggleIndicatorDemo {
  protected readonly nodes: TreeNode[] = [
    {
      label: 'Design tools',
      children: [{ label: 'Figma' }, { label: 'Sketch' }],
    },
  ];
}
