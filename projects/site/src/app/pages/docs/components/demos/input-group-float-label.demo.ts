import { Component } from '@angular/core';
import { FloatLabelComponent, InputGroupAddonDirective, InputGroupComponent, InputTextDirective } from '@medra.dev/ui';

@Component({
  selector: 'app-input-group-float-label-demo',
  imports: [InputGroupComponent, InputGroupAddonDirective, FloatLabelComponent, InputTextDirective],
  templateUrl: './input-group-float-label.demo.html',
})
export class InputGroupFloatLabelDemo {}
