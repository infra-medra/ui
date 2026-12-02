import { Component, signal } from '@angular/core';
import { ButtonDirective, FieldsetComponent, TextareaDirective } from '@medra.dev/ui';

@Component({
  selector: 'app-fieldset-controlled-demo',
  imports: [ButtonDirective, FieldsetComponent, TextareaDirective],
  templateUrl: './fieldset-controlled.demo.html',
})
export class FieldsetControlledDemo {
  protected readonly collapsed = signal(false);
}
