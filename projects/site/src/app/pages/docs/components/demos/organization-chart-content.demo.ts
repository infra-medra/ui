import { Component } from '@angular/core';
import { OrganizationChartComponent, type OrgChartNode } from '@medra.dev/ui';

interface TeamMember {
  readonly initials: string;
  readonly title: string;
}

@Component({
  selector: 'app-organization-chart-content-demo',
  imports: [OrganizationChartComponent],
  templateUrl: './organization-chart-content.demo.html',
})
export class OrganizationChartContentDemo {
  protected readonly team: OrgChartNode<TeamMember> = {
    label: 'Amara Osei',
    data: { initials: 'AO', title: 'Head of Design' },
    children: [
      {
        label: 'Kenji Mori',
        data: { initials: 'KM', title: 'Design Systems Lead' },
        children: [{ label: 'Ines Duarte', data: { initials: 'ID', title: 'Product Designer' } }],
      },
      {
        label: 'Lucía Ferrer',
        data: { initials: 'LF', title: 'Research Lead' },
        children: [{ label: 'Tomás Rivera', data: { initials: 'TR', title: 'User Researcher' } }],
      },
    ],
  };
}
