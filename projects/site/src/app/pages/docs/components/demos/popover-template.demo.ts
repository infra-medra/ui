import { Component } from '@angular/core';
import { ButtonDirective, IconComponent, PopoverComponent, TagComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-popover-template-demo',
  imports: [ButtonDirective, IconComponent, PopoverComponent, TagComponent],
  templateUrl: './popover-template.demo.html',
})
export class PopoverTemplateDemo {}
