import { Component } from '@angular/core';
import { FieldsetComponent, InputTextDirective } from '@medra.dev/ui';

@Component({
  selector: 'app-fieldset-basic-demo',
  imports: [FieldsetComponent, InputTextDirective],
  templateUrl: './fieldset-basic.demo.html',
})
export class FieldsetBasicDemo {}
