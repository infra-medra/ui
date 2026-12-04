import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { ColorPickerComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-color-picker-reactive-forms-demo',
  imports: [ReactiveFormsModule, ColorPickerComponent],
  templateUrl: './color-picker-reactive-forms.demo.html',
})
export class ColorPickerReactiveFormsDemo {
  protected readonly colorControl = new FormControl('#f59e0b', { nonNullable: true });
}
