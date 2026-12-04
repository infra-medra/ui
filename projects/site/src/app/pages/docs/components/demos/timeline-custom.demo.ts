import { Component } from '@angular/core';
import { IconComponent, TimelineComponent } from '@medra.dev/ui';

interface LaunchStep {
  title: string;
  detail: string;
  icon: string;
  done: boolean;
}

@Component({
  selector: 'app-timeline-custom-demo',
  imports: [TimelineComponent, IconComponent],
  templateUrl: './timeline-custom.demo.html',
})
export class TimelineCustomDemo {
  protected readonly steps: LaunchStep[] = [
    {
      title: 'Draft the announcement',
      detail: 'Write the post and the in-app banner copy.',
      icon: 'fa-solid fa-pencil',
      done: true,
    },
    {
      title: 'Review with the team',
      detail: 'Product, support and legal sign off.',
      icon: 'fa-solid fa-check',
      done: true,
    },
    {
      title: 'Email the beta group',
      detail: 'Early users get a preview link a day ahead.',
      icon: 'fa-solid fa-envelope',
      done: false,
    },
    {
      title: 'Launch',
      detail: 'Publish the post and turn the feature on for everyone.',
      icon: 'fa-solid fa-star',
      done: false,
    },
  ];
}
