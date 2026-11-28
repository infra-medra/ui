import { Component } from '@angular/core';
import { TreeComponent, type TreeNode } from '@medra.dev/ui';

@Component({
  selector: 'app-tree-empty-demo',
  imports: [TreeComponent],
  templateUrl: './tree-empty.demo.html',
})
export class TreeEmptyDemo {
  protected readonly nodes: TreeNode[] = [];
}
