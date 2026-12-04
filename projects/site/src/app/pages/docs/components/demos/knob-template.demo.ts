import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { KnobComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-knob-template-demo',
  imports: [FormsModule, KnobComponent],
  templateUrl: './knob-template.demo.html',
})
export class KnobTemplateDemo {
  protected value = 60;
  protected readonly formatPercent = (v: number): string => `${v}%`;
}
