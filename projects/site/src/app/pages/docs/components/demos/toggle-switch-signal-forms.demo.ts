import { Component, signal } from '@angular/core';
import { FormField, form, validate } from '@angular/forms/signals';
import { ButtonDirective, ToggleSwitchComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-toggle-switch-signal-forms-demo',
  imports: [FormField, ToggleSwitchComponent, ButtonDirective],
  templateUrl: './toggle-switch-signal-forms.demo.html',
})
export class ToggleSwitchSignalFormsDemo {
  protected readonly model = signal({ checked: false });
  protected readonly submitted = signal(false);
  protected readonly toggleForm = form(this.model, (path) => {
    validate(path.checked, ({ value }) => {
      if (this.submitted() && !value()) {
        return { kind: 'required', message: 'Required.' };
      }
      return undefined;
    });
  });

  protected onSubmit(event: Event): void {
    event.preventDefault();
    this.submitted.set(true);
  }
}
