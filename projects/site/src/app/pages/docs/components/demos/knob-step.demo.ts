import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { KnobComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-knob-step-demo',
  imports: [FormsModule, KnobComponent],
  templateUrl: './knob-step.demo.html',
})
export class KnobStepDemo {
  protected value = 20;
}
