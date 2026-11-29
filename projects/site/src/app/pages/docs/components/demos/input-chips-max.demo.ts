import { Component, signal } from '@angular/core';
import { InputChipsComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-input-chips-max-demo',
  imports: [InputChipsComponent],
  templateUrl: './input-chips-max.demo.html',
})
export class InputChipsMaxDemo {
  protected readonly tags = signal<readonly string[]>(['one', 'two']);
}
