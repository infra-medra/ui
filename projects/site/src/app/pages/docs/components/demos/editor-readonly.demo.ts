import { Component, signal } from '@angular/core';
import { EditorComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-editor-readonly-demo',
  imports: [EditorComponent],
  templateUrl: './editor-readonly.demo.html',
})
export class EditorReadonlyDemo {
  protected readonly content = signal('<p>This content is <strong>read-only</strong> and cannot be edited.</p>');
}
