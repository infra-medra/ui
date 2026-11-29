import { Component, signal } from '@angular/core';
import { InputChipsComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-input-chips-add-on-tab-demo',
  imports: [InputChipsComponent],
  templateUrl: './input-chips-add-on-tab.demo.html',
})
export class InputChipsAddOnTabDemo {
  protected readonly tags = signal<readonly string[]>([]);
}
