import { Component, signal } from '@angular/core';
import { FormField, form } from '@angular/forms/signals';
import { PasswordComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-password-signal-forms-demo',
  imports: [FormField, PasswordComponent],
  templateUrl: './password-signal-forms.demo.html',
})
export class PasswordSignalFormsDemo {
  private readonly model = signal({ password: '' });
  protected readonly accountForm = form(this.model);
  protected readonly current = () => this.model().password;
}
