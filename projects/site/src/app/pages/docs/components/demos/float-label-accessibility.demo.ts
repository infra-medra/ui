import { Component } from '@angular/core';
import { FloatLabelComponent, FloatLabelTextDirective, InputTextDirective } from '@medra.dev/ui';

@Component({
  selector: 'app-float-label-accessibility-demo',
  imports: [FloatLabelComponent, FloatLabelTextDirective, InputTextDirective],
  templateUrl: './float-label-accessibility.demo.html',
})
export class FloatLabelAccessibilityDemo {}
