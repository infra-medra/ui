import { Component } from '@angular/core';
import { InputGroupAddonDirective, InputGroupComponent, InputTextDirective } from '@medra.dev/ui';

@Component({
  selector: 'app-input-group-multiple-demo',
  imports: [InputGroupComponent, InputGroupAddonDirective, InputTextDirective],
  templateUrl: './input-group-multiple.demo.html',
})
export class InputGroupMultipleDemo {}
