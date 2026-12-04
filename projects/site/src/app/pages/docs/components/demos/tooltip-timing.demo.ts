import { Component } from '@angular/core';
import { ButtonDirective, TooltipDirective } from '@medra.dev/ui';

@Component({
  selector: 'app-tooltip-timing-demo',
  imports: [ButtonDirective, TooltipDirective],
  templateUrl: './tooltip-timing.demo.html',
})
export class TooltipTimingDemo {}
