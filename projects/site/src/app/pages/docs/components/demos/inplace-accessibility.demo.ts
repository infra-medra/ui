import { Component } from '@angular/core';
import {
  InplaceComponent,
  InplaceContentDirective,
  InplaceDisplayDirective,
  InputTextDirective,
} from '@medra.dev/ui';

@Component({
  selector: 'app-inplace-accessibility-demo',
  imports: [InplaceComponent, InplaceContentDirective, InplaceDisplayDirective, InputTextDirective],
  templateUrl: './inplace-accessibility.demo.html',
})
export class InplaceAccessibilityDemo {}
