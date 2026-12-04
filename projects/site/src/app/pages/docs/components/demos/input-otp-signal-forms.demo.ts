import { Component, signal } from '@angular/core';
import { FormField, form, validate } from '@angular/forms/signals';
import { ButtonDirective, InputOtpComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-input-otp-signal-forms-demo',
  imports: [FormField, InputOtpComponent, ButtonDirective],
  templateUrl: './input-otp-signal-forms.demo.html',
})
export class InputOtpSignalFormsDemo {
  protected readonly model = signal({ otp: '' });
  protected readonly submitted = signal(false);
  protected readonly otpForm = form(this.model, (path) => {
    validate(path.otp, ({ value }) => {
      if (this.submitted() && value().length < 4) {
        return { kind: 'minLength', message: 'Enter all 4 digits.' };
      }
      return undefined;
    });
  });

  protected onSubmit(event: Event): void {
    event.preventDefault();
    this.submitted.set(true);
  }
}
