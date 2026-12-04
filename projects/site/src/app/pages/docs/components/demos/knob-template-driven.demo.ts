import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ButtonDirective, KnobComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-knob-template-driven-demo',
  imports: [FormsModule, KnobComponent, ButtonDirective],
  templateUrl: './knob-template-driven.demo.html',
})
export class KnobTemplateDrivenDemo {
  protected value = 0;
}
