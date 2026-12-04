import { Component, signal } from '@angular/core';
import { FormField, form, validate } from '@angular/forms/signals';
import { ButtonDirective, KnobComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-knob-signal-forms-demo',
  imports: [FormField, KnobComponent, ButtonDirective],
  templateUrl: './knob-signal-forms.demo.html',
})
export class KnobSignalFormsDemo {
  protected readonly model = signal({ value: 0 });
  protected readonly submitted = signal(false);
  protected readonly knobForm = form(this.model, (path) => {
    validate(path.value, ({ value }) => {
      if (this.submitted() && value() < 10) {
        return { kind: 'min', message: 'Value must be at least 10.' };
      }
      return undefined;
    });
  });

  protected onSubmit(event: Event): void {
    event.preventDefault();
    this.submitted.set(true);
  }
}
