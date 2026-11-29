import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { ToggleButtonComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-toggle-button-reactive-forms-demo',
  imports: [ReactiveFormsModule, ToggleButtonComponent],
  templateUrl: './toggle-button-reactive-forms.demo.html',
})
export class ToggleButtonReactiveFormsDemo {
  protected readonly checkedControl = new FormControl(true, { nonNullable: true });
}
