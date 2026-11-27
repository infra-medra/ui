import { Component, signal } from '@angular/core';
import { ButtonDirective, TreeComponent, type TreeNode } from '@medra.dev/ui';

@Component({
  selector: 'app-tree-controlled-demo',
  imports: [TreeComponent, ButtonDirective],
  templateUrl: './tree-controlled.demo.html',
})
export class TreeControlledDemo {
  protected readonly nodes = signal<TreeNode[]>([
    {
      label: 'Design tools',
      expanded: true,
      children: [{ label: 'Figma' }, { label: 'Sketch' }],
    },
    {
      label: 'Development tools',
      expanded: true,
      children: [{ label: 'VS Code' }, { label: 'Docker Desktop' }],
    },
  ]);

  protected expandAll(): void {
    this.nodes.update((items) => items.map((item) => ({ ...item, expanded: true })));
  }

  protected collapseAll(): void {
    this.nodes.update((items) => items.map((item) => ({ ...item, expanded: false })));
  }
}
