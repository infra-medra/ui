import { Component } from '@angular/core';
import { ScrollPanelComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-scroll-panel-custom-demo',
  imports: [ScrollPanelComponent],
  templateUrl: './scroll-panel-custom.demo.html',
})
export class ScrollPanelCustomDemo {
  protected readonly updates = Array.from(
    { length: 12 },
    (_, i) =>
      `Week ${i + 1}: the team shipped ${i + 2} improvements and closed ${i * 3 + 4} issues.`,
  );
}
