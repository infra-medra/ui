import { Component } from '@angular/core';
import { ButtonDirective, TooltipDirective } from '@medra.dev/ui';

@Component({
  selector: 'app-tooltip-accessibility-demo',
  imports: [ButtonDirective, TooltipDirective],
  templateUrl: './tooltip-accessibility.demo.html',
})
export class TooltipAccessibilityDemo {}
