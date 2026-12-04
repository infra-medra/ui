import { Component, signal } from '@angular/core';
import { ColorPickerComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-color-picker-format-demo',
  imports: [ColorPickerComponent],
  templateUrl: './color-picker-format.demo.html',
})
export class ColorPickerFormatDemo {
  protected readonly hexColor = signal('#3b82f6');
  protected readonly rgbColor = signal('rgb(16, 185, 129)');
  protected readonly hsbColor = signal('hsb(262, 83%, 58%)');
}
