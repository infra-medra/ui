import { Component } from '@angular/core';
import { ButtonDirective, TooltipDirective } from '@medra.dev/ui';

@Component({
  selector: 'app-tooltip-custom-demo',
  imports: [ButtonDirective, TooltipDirective],
  templateUrl: './tooltip-custom.demo.html',
})
export class TooltipCustomDemo {}
