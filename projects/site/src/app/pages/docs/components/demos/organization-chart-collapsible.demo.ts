import { Component, signal } from '@angular/core';
import { OrganizationChartComponent, type OrgChartNode } from '@medra.dev/ui';

@Component({
  selector: 'app-organization-chart-collapsible-demo',
  imports: [OrganizationChartComponent],
  templateUrl: './organization-chart-collapsible.demo.html',
})
export class OrganizationChartCollapsibleDemo {
  protected readonly log = signal('Use the arrows to open or close a team.');

  protected readonly chart: OrgChartNode = {
    label: 'Head of Support',
    children: [
      { label: 'Tier 1 Support', children: [{ label: 'Chat Agent' }, { label: 'Email Agent' }] },
      { label: 'Tier 2 Support', expanded: false, children: [{ label: 'Escalations Engineer' }, { label: 'Billing Specialist' }] },
    ],
  };
}
