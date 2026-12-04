import { Component } from '@angular/core';
import { AvatarComponent, FieldsetComponent, FieldsetLegendDirective } from '@medra.dev/ui';

@Component({
  selector: 'app-fieldset-template-demo',
  imports: [AvatarComponent, FieldsetComponent, FieldsetLegendDirective],
  templateUrl: './fieldset-template.demo.html',
})
export class FieldsetTemplateDemo {}
