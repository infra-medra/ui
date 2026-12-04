import { Component, signal } from '@angular/core';
import { SplitterComponent, SplitterGutterComponent, SplitterPanelComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-splitter-collapsible-demo',
  imports: [SplitterComponent, SplitterGutterComponent, SplitterPanelComponent],
  templateUrl: './splitter-collapsible.demo.html',
})
export class SplitterCollapsibleDemo {
  protected readonly collapsed = signal(false);
}
