import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { InputChipsComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-input-chips-template-driven-demo',
  imports: [FormsModule, InputChipsComponent],
  templateUrl: './input-chips-template-driven.demo.html',
})
export class InputChipsTemplateDrivenDemo {
  protected tags: string[] = ['ui', 'docs'];
}
