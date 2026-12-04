import { Component } from '@angular/core';
import {
  ButtonDirective,
  InplaceComponent,
  InplaceDisplayDirective,
  InputTextDirective,
} from '@medra.dev/ui';

@Component({
  selector: 'app-inplace-input-demo',
  imports: [ButtonDirective, InplaceComponent, InplaceDisplayDirective, InputTextDirective],
  templateUrl: './inplace-input.demo.html',
})
export class InplaceInputDemo {}
