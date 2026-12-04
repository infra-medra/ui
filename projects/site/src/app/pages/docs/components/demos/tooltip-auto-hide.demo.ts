import { Component } from '@angular/core';
import { ButtonDirective, TooltipDirective } from '@medra.dev/ui';

@Component({
  selector: 'app-tooltip-auto-hide-demo',
  imports: [ButtonDirective, TooltipDirective],
  templateUrl: './tooltip-auto-hide.demo.html',
})
export class TooltipAutoHideDemo {}
