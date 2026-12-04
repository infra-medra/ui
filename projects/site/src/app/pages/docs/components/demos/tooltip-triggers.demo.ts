import { Component } from '@angular/core';
import { ButtonDirective, InputTextDirective, TooltipDirective } from '@medra.dev/ui';

@Component({
  selector: 'app-tooltip-triggers-demo',
  imports: [ButtonDirective, InputTextDirective, TooltipDirective],
  templateUrl: './tooltip-triggers.demo.html',
})
export class TooltipTriggersDemo {}
