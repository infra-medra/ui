import { Component, signal } from '@angular/core';
import { FormField, form } from '@angular/forms/signals';
import { InputChipsComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-input-chips-signal-forms-demo',
  imports: [FormField, InputChipsComponent],
  templateUrl: './input-chips-signal-forms.demo.html',
})
export class InputChipsSignalFormsDemo {
  private readonly model = signal<{ tags: readonly string[] }>({ tags: [] });
  protected readonly tagsForm = form(this.model);
  protected readonly current = () => this.model().tags.join(', ');
}
