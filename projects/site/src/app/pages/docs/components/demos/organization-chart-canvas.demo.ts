import { Component, signal } from '@angular/core';
import { OrganizationChartComponent, type OrgChartDirection, type OrgChartNode, type OrgChartOrientation } from '@medra.dev/ui';
import { COMPANY_CHART } from './organization-chart-demo-data';

@Component({
  selector: 'app-organization-chart-canvas-demo',
  imports: [OrganizationChartComponent],
  templateUrl: './organization-chart-canvas.demo.html',
})
export class OrganizationChartCanvasDemo {
  protected readonly chart = COMPANY_CHART;
  protected readonly orientation = signal<OrgChartOrientation>('vertical');
  protected readonly direction = signal<OrgChartDirection>('ltr');
  protected readonly selection = signal<OrgChartNode | readonly OrgChartNode[] | null>(null);

  protected toggleDirection(): void {
    this.direction.set(this.direction() === 'ltr' ? 'rtl' : 'ltr');
  }
}
