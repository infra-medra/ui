import { Component } from '@angular/core';
import { TimelineComponent } from '@medra.dev/ui';
import { RELEASE_EVENTS } from './timeline-demo-data';

@Component({
  selector: 'app-timeline-opposite-demo',
  imports: [TimelineComponent],
  templateUrl: './timeline-opposite.demo.html',
})
export class TimelineOppositeDemo {
  protected readonly releases = RELEASE_EVENTS;
}
