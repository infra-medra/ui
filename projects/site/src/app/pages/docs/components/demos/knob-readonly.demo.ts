import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { KnobComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-knob-readonly-demo',
  imports: [FormsModule, KnobComponent],
  templateUrl: './knob-readonly.demo.html',
})
export class KnobReadonlyDemo {
  protected value = 65;
}
