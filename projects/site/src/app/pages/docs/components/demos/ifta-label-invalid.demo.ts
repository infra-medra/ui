import { Component } from '@angular/core';
import { IftaLabelComponent, IftaLabelTextDirective, InputTextDirective } from '@medra.dev/ui';

@Component({
  selector: 'app-ifta-label-invalid-demo',
  imports: [IftaLabelComponent, IftaLabelTextDirective, InputTextDirective],
  templateUrl: './ifta-label-invalid.demo.html',
})
export class IftaLabelInvalidDemo {}
