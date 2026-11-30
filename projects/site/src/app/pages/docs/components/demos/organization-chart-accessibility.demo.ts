import { Component, signal } from '@angular/core';
import { OrganizationChartComponent, type OrgChartNode } from '@medra.dev/ui';

@Component({
  selector: 'app-organization-chart-accessibility-demo',
  imports: [OrganizationChartComponent],
  templateUrl: './organization-chart-accessibility.demo.html',
})
export class OrganizationChartAccessibilityDemo {
  protected readonly selection = signal<OrgChartNode | readonly OrgChartNode[] | null>(null);

  protected readonly chart: OrgChartNode = {
    label: 'Head of Product',
    children: [
      { label: 'Design Lead', children: [{ label: 'Product Designer' }] },
      { label: 'Research Lead', children: [{ label: 'User Researcher' }] },
      { label: 'Analytics Lead' },
    ],
  };
}
