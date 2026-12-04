import { Component, signal } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { ButtonDirective, OrganizationChartComponent, type OrgChartCollapsedKeys, type OrgChartNode } from '@medra.dev/ui';

@Component({
  selector: 'app-organization-chart-controlled-demo',
  imports: [OrganizationChartComponent, ButtonDirective, JsonPipe],
  templateUrl: './organization-chart-controlled.demo.html',
})
export class OrganizationChartControlledDemo {
  protected readonly chart: OrgChartNode = {
    key: 'platform',
    label: 'Platform',
    children: [
      { key: 'runtime', label: 'Runtime', children: [{ label: 'Scheduler' }, { label: 'Storage' }] },
      { key: 'tooling', label: 'Tooling', children: [{ label: 'CLI' }, { label: 'Dashboard' }] },
    ],
  };

  protected readonly collapsedKeys = signal<OrgChartCollapsedKeys | null>({});

  protected expandAll(): void {
    this.collapsedKeys.set({});
  }

  protected collapseAll(): void {
    this.collapsedKeys.set({ platform: true, runtime: true, tooling: true });
  }
}
