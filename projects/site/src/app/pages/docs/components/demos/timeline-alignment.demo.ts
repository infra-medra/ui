import { Component } from '@angular/core';
import { TimelineComponent } from '@medra.dev/ui';
import { RELEASE_EVENTS } from './timeline-demo-data';

@Component({
  selector: 'app-timeline-alignment-demo',
  imports: [TimelineComponent],
  templateUrl: './timeline-alignment.demo.html',
})
export class TimelineAlignmentDemo {
  protected readonly releases = RELEASE_EVENTS;
}
