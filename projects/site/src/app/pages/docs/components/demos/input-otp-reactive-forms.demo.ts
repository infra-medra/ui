import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ButtonDirective, InputOtpComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-input-otp-reactive-forms-demo',
  imports: [ReactiveFormsModule, InputOtpComponent, ButtonDirective],
  templateUrl: './input-otp-reactive-forms.demo.html',
})
export class InputOtpReactiveFormsDemo {
  protected readonly form = new FormGroup({
    otp: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.minLength(4)] }),
  });

  protected onSubmit(): void {
    this.form.markAllAsTouched();
  }
}
