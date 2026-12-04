import { Component, signal } from '@angular/core';
import { FormField, form } from '@angular/forms/signals';
import { EditorComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-editor-signal-forms-demo',
  imports: [FormField, EditorComponent],
  templateUrl: './editor-signal-forms.demo.html',
})
export class EditorSignalFormsDemo {
  private readonly model = signal({ body: '<p>Signal Forms content</p>' });
  protected readonly articleForm = form(this.model);
  protected readonly current = () => this.model().body;
}
