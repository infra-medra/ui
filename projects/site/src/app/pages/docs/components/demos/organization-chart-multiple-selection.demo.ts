import { Component, signal } from '@angular/core';
import { OrganizationChartComponent, type OrgChartNode } from '@medra.dev/ui';
import { COMPANY_CHART } from './organization-chart-demo-data';

@Component({
  selector: 'app-organization-chart-multiple-selection-demo',
  imports: [OrganizationChartComponent],
  templateUrl: './organization-chart-multiple-selection.demo.html',
})
export class OrganizationChartMultipleSelectionDemo {
  protected readonly chart = COMPANY_CHART;
  protected readonly selection = signal<OrgChartNode | readonly OrgChartNode[] | null>([]);
  protected readonly log = signal('Nothing selected yet.');
}
