import { Component } from '@angular/core';
import { InputGroupAddonDirective, InputGroupComponent, InputTextDirective } from '@medra.dev/ui';

@Component({
  selector: 'app-input-group-sizes-demo',
  imports: [InputGroupComponent, InputGroupAddonDirective, InputTextDirective],
  templateUrl: './input-group-sizes.demo.html',
})
export class InputGroupSizesDemo {}
