import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { KnobComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-knob-stroke-demo',
  imports: [FormsModule, KnobComponent],
  templateUrl: './knob-stroke.demo.html',
})
export class KnobStrokeDemo {
  protected value = 55;
}
