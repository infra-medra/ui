import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { EditorComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-editor-reactive-forms-demo',
  imports: [ReactiveFormsModule, EditorComponent],
  templateUrl: './editor-reactive-forms.demo.html',
})
export class EditorReactiveFormsDemo {
  protected readonly bodyControl = new FormControl('<p>Reactive Forms content</p>', { nonNullable: true });
}
