import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ButtonDirective, ToggleSwitchComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-toggle-switch-reactive-forms-demo',
  imports: [ReactiveFormsModule, ToggleSwitchComponent, ButtonDirective],
  templateUrl: './toggle-switch-reactive-forms.demo.html',
})
export class ToggleSwitchReactiveFormsDemo {
  protected readonly form = new FormGroup({
    checked: new FormControl(false, { nonNullable: true, validators: [Validators.requiredTrue] }),
  });

  protected onSubmit(): void {
    this.form.markAllAsTouched();
  }
}
