import { Component } from '@angular/core';
import { ButtonDirective, IconComponent, TooltipDirective } from '@medra.dev/ui';

@Component({
  selector: 'app-tooltip-template-demo',
  imports: [ButtonDirective, IconComponent, TooltipDirective],
  templateUrl: './tooltip-template.demo.html',
})
export class TooltipTemplateDemo {}
