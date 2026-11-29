import { Component } from '@angular/core';
import { FloatLabelComponent, FloatLabelTextDirective, IconComponent, IconFieldComponent, IconFieldIconDirective, InputTextDirective } from '@medra.dev/ui';

@Component({
  selector: 'app-icon-field-float-label-demo',
  imports: [FloatLabelComponent, FloatLabelTextDirective, IconFieldComponent, IconFieldIconDirective, IconComponent, InputTextDirective],
  templateUrl: './icon-field-float-label.demo.html',
})
export class IconFieldFloatLabelDemo {}
