import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { EditorComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-editor-template-driven-demo',
  imports: [FormsModule, EditorComponent],
  templateUrl: './editor-template-driven.demo.html',
})
export class EditorTemplateDrivenDemo {
  protected body = '<p>Template-driven content</p>';
}
