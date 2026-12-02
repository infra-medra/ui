import { Component } from '@angular/core';
import { SplitterComponent, SplitterGutterComponent, SplitterPanelComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-splitter-min-max-demo',
  imports: [SplitterComponent, SplitterGutterComponent, SplitterPanelComponent],
  templateUrl: './splitter-min-max.demo.html',
})
export class SplitterMinMaxDemo {}
