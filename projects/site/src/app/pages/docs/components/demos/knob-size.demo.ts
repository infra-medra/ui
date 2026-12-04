import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { KnobComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-knob-size-demo',
  imports: [FormsModule, KnobComponent],
  templateUrl: './knob-size.demo.html',
})
export class KnobSizeDemo {
  protected value = 75;
}
