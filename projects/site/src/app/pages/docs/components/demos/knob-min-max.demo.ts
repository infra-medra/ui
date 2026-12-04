import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { KnobComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-knob-min-max-demo',
  imports: [FormsModule, KnobComponent],
  templateUrl: './knob-min-max.demo.html',
})
export class KnobMinMaxDemo {
  protected value = 10;
}
