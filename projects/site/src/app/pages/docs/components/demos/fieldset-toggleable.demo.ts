import { Component } from '@angular/core';
import { FieldsetComponent, InputTextDirective } from '@medra.dev/ui';

@Component({
  selector: 'app-fieldset-toggleable-demo',
  imports: [FieldsetComponent, InputTextDirective],
  templateUrl: './fieldset-toggleable.demo.html',
})
export class FieldsetToggleableDemo {}
