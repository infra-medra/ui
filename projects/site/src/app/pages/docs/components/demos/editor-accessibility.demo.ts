import { Component, signal } from '@angular/core';
import { EditorComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-editor-accessibility-demo',
  imports: [EditorComponent],
  templateUrl: './editor-accessibility.demo.html',
})
export class EditorAccessibilityDemo {
  protected readonly content = signal('<p>Use Tab to enter the toolbar, then ArrowLeft/ArrowRight.</p>');
}
