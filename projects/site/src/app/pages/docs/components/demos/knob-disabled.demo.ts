import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { KnobComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-knob-disabled-demo',
  imports: [FormsModule, KnobComponent],
  templateUrl: './knob-disabled.demo.html',
})
export class KnobDisabledDemo {
  protected value = 35;
}
