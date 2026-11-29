import { Component, signal } from '@angular/core';
import { EditorComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-editor-disabled-demo',
  imports: [EditorComponent],
  templateUrl: './editor-disabled.demo.html',
})
export class EditorDisabledDemo {
  protected readonly content = signal('<p>Disabled editor content.</p>');
}
