import { Component } from '@angular/core';
import { SplitterComponent, SplitterGutterComponent, SplitterPanelComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-splitter-nested-demo',
  imports: [SplitterComponent, SplitterGutterComponent, SplitterPanelComponent],
  templateUrl: './splitter-nested.demo.html',
})
export class SplitterNestedDemo {}
