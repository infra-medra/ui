import { Component } from '@angular/core';
import { TimelineComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-timeline-horizontal-demo',
  imports: [TimelineComponent],
  templateUrl: './timeline-horizontal.demo.html',
})
export class TimelineHorizontalDemo {
  protected readonly years = ['2023', '2024', '2025', '2026'];
}
