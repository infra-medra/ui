import { Component, signal } from '@angular/core';
import { ColorPickerComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-color-picker-sizes-demo',
  imports: [ColorPickerComponent],
  templateUrl: './color-picker-sizes.demo.html',
})
export class ColorPickerSizesDemo {
  protected readonly color = signal('#6366f1');
}
