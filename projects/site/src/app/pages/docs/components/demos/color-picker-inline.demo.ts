import { Component, signal } from '@angular/core';
import { ColorPickerComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-color-picker-inline-demo',
  imports: [ColorPickerComponent],
  templateUrl: './color-picker-inline.demo.html',
})
export class ColorPickerInlineDemo {
  protected readonly color = signal('#10b981');
}
