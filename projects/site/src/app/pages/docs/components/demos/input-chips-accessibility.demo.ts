import { Component, signal } from '@angular/core';
import { InputChipsComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-input-chips-accessibility-demo',
  imports: [InputChipsComponent],
  templateUrl: './input-chips-accessibility.demo.html',
})
export class InputChipsAccessibilityDemo {
  protected readonly tags = signal<readonly string[]>(['keyboard', 'roving']);
}
