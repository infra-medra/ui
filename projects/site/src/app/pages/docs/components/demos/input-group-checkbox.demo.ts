import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CheckboxComponent, InputGroupAddonDirective, InputGroupComponent, InputTextDirective } from '@medra.dev/ui';

@Component({
  selector: 'app-input-group-checkbox-demo',
  imports: [FormsModule, InputGroupComponent, InputGroupAddonDirective, CheckboxComponent, InputTextDirective],
  templateUrl: './input-group-checkbox.demo.html',
})
export class InputGroupCheckboxDemo {
  protected enabled = true;
}
