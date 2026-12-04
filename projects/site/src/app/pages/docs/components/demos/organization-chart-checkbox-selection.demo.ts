import { Component, computed, signal } from '@angular/core';
import { OrganizationChartComponent, type OrgChartNode } from '@medra.dev/ui';
import { COMPANY_CHART } from './organization-chart-demo-data';

@Component({
  selector: 'app-organization-chart-checkbox-selection-demo',
  imports: [OrganizationChartComponent],
  templateUrl: './organization-chart-checkbox-selection.demo.html',
})
export class OrganizationChartCheckboxSelectionDemo {
  protected readonly chart = COMPANY_CHART;
  protected readonly selection = signal<OrgChartNode | readonly OrgChartNode[] | null>([]);
  protected readonly checkedLabels = computed(() => {
    const selection = this.selection();
    const nodes = Array.isArray(selection) ? (selection as readonly OrgChartNode[]) : [];
    return nodes.map((node) => node.label).join(', ') || 'none';
  });
}
