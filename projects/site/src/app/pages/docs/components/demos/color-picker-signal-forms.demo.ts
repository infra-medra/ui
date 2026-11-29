import { Component, signal } from '@angular/core';
import { FormField, form } from '@angular/forms/signals';
import { ColorPickerComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-color-picker-signal-forms-demo',
  imports: [FormField, ColorPickerComponent],
  templateUrl: './color-picker-signal-forms.demo.html',
})
export class ColorPickerSignalFormsDemo {
  private readonly model = signal({ color: '#3b82f6' });
  protected readonly themeForm = form(this.model);
  protected readonly current = () => this.model().color;
}
