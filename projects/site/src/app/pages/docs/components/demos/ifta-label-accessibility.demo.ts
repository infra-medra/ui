import { Component } from '@angular/core';
import { IftaLabelComponent, IftaLabelTextDirective, InputTextDirective } from '@medra.dev/ui';

@Component({
  selector: 'app-ifta-label-accessibility-demo',
  imports: [IftaLabelComponent, IftaLabelTextDirective, InputTextDirective],
  templateUrl: './ifta-label-accessibility.demo.html',
})
export class IftaLabelAccessibilityDemo {}
