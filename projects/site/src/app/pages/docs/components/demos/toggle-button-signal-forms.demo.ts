import { Component, signal } from '@angular/core';
import { FormField, form } from '@angular/forms/signals';
import { ToggleButtonComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-toggle-button-signal-forms-demo',
  imports: [FormField, ToggleButtonComponent],
  templateUrl: './toggle-button-signal-forms.demo.html',
})
export class ToggleButtonSignalFormsDemo {
  private readonly model = signal({ notifications: false });
  protected readonly settingsForm = form(this.model);
  protected readonly current = () => this.model().notifications;
}
