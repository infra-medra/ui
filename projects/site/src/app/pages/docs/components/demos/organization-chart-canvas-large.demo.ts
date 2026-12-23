import { Component } from '@angular/core';
import { OrganizationChartComponent, type OrgChartNode } from '@medra.dev/ui';

const BRANCHING = 6;
const DEPTH = 5;

/** A regular tree with 9,331 nodes, labelled by their path: `Node 3.1.4`. */
function build(path: string, depth: number): OrgChartNode {
  return {
    label: path === '' ? 'Root' : `Node ${path}`,
    ...(depth > 0 ? { children: Array.from({ length: BRANCHING }, (_, i) => build(path === '' ? `${i}` : `${path}.${i}`, depth - 1)) } : {}),
  };
}

@Component({
  selector: 'app-organization-chart-canvas-large-demo',
  imports: [OrganizationChartComponent],
  templateUrl: './organization-chart-canvas-large.demo.html',
})
export class OrganizationChartCanvasLargeDemo {
  protected readonly chart = build('', DEPTH);
}
