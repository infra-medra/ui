import { Component } from '@angular/core';
import { InputGroupAddonDirective, InputGroupComponent, InputTextDirective } from '@medra.dev/ui';

@Component({
  selector: 'app-input-group-accessibility-demo',
  imports: [InputGroupComponent, InputGroupAddonDirective, InputTextDirective],
  templateUrl: './input-group-accessibility.demo.html',
})
export class InputGroupAccessibilityDemo {}
