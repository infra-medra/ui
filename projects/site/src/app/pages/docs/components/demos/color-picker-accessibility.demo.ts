import { Component, signal } from '@angular/core';
import { ColorPickerComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-color-picker-accessibility-demo',
  imports: [ColorPickerComponent],
  templateUrl: './color-picker-accessibility.demo.html',
})
export class ColorPickerAccessibilityDemo {
  protected readonly color = signal('#8b5cf6');
}
