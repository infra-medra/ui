import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { KnobComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-knob-accessibility-demo',
  imports: [FormsModule, KnobComponent],
  templateUrl: './knob-accessibility.demo.html',
})
export class KnobAccessibilityDemo {
  protected value = 50;
}
