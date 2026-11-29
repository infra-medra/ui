import { Component, signal } from '@angular/core';
import { InputChipsComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-input-chips-separator-demo',
  imports: [InputChipsComponent],
  templateUrl: './input-chips-separator.demo.html',
})
export class InputChipsSeparatorDemo {
  protected readonly tags = signal<readonly string[]>([]);
}
