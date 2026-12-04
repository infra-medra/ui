import { Component, signal } from '@angular/core';
import { InputChipsComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-input-chips-allow-duplicates-demo',
  imports: [InputChipsComponent],
  templateUrl: './input-chips-allow-duplicates.demo.html',
})
export class InputChipsAllowDuplicatesDemo {
  protected readonly tags = signal<readonly string[]>(['repeat']);
}
