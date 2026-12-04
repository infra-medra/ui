import { Component } from '@angular/core';
import { TimelineComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-timeline-accessibility-demo',
  imports: [TimelineComponent],
  templateUrl: './timeline-accessibility.demo.html',
})
export class TimelineAccessibilityDemo {
  protected readonly tasks = [
    'Create your account',
    'Invite your team',
    'Connect a data source',
    'Publish your first report',
  ];
}
