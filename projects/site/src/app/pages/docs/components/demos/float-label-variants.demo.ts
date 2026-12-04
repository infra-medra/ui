import { Component } from '@angular/core';
import { FloatLabelComponent, FloatLabelTextDirective, InputTextDirective } from '@medra.dev/ui';

@Component({
  selector: 'app-float-label-variants-demo',
  imports: [FloatLabelComponent, FloatLabelTextDirective, InputTextDirective],
  templateUrl: './float-label-variants.demo.html',
})
export class FloatLabelVariantsDemo {}
