import { Component } from '@angular/core';
import { FloatLabelComponent, FloatLabelTextDirective, InputTextDirective } from '@medra.dev/ui';

@Component({
  selector: 'app-float-label-invalid-demo',
  imports: [FloatLabelComponent, FloatLabelTextDirective, InputTextDirective],
  templateUrl: './float-label-invalid.demo.html',
})
export class FloatLabelInvalidDemo {}
