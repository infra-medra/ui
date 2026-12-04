import { Component } from '@angular/core';
import { SplitterComponent, SplitterGutterComponent, SplitterPanelComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-splitter-vertical-demo',
  imports: [SplitterComponent, SplitterGutterComponent, SplitterPanelComponent],
  templateUrl: './splitter-vertical.demo.html',
})
export class SplitterVerticalDemo {}
