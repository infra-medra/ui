import { Component } from '@angular/core';
import { OrganizationChartComponent } from '@medra.dev/ui';
import { COMPANY_CHART } from './organization-chart-demo-data';

@Component({
  selector: 'app-organization-chart-basic-demo',
  imports: [OrganizationChartComponent],
  templateUrl: './organization-chart-basic.demo.html',
})
export class OrganizationChartBasicDemo {
  protected readonly chart = COMPANY_CHART;
}
