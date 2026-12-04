import { Component, signal } from '@angular/core';
import { ButtonDirective, FieldsetComponent, InputTextDirective } from '@medra.dev/ui';

@Component({
  selector: 'app-fieldset-disabled-demo',
  imports: [ButtonDirective, FieldsetComponent, InputTextDirective],
  templateUrl: './fieldset-disabled.demo.html',
})
export class FieldsetDisabledDemo {
  protected readonly locked = signal(false);
}
