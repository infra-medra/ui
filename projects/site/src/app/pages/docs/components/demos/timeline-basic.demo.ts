import { Component } from '@angular/core';
import { TimelineComponent } from '@medra.dev/ui';
import { SHIPMENT_EVENTS } from './timeline-demo-data';

@Component({
  selector: 'app-timeline-basic-demo',
  imports: [TimelineComponent],
  templateUrl: './timeline-basic.demo.html',
})
export class TimelineBasicDemo {
  protected readonly events = SHIPMENT_EVENTS;
}
