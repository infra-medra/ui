import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ButtonDirective, KnobComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-knob-reactive-demo',
  imports: [FormsModule, KnobComponent, ButtonDirective],
  templateUrl: './knob-reactive.demo.html',
})
export class KnobReactiveDemo {
  protected value = 0;

  protected increment(): void {
    this.value = Math.min(100, this.value + 10);
  }

  protected decrement(): void {
    this.value = Math.max(0, this.value - 10);
  }
}
