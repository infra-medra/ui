import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ColorPickerComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-color-picker-template-driven-demo',
  imports: [FormsModule, ColorPickerComponent],
  templateUrl: './color-picker-template-driven.demo.html',
})
export class ColorPickerTemplateDrivenDemo {
  protected color = '#10b981';
}
