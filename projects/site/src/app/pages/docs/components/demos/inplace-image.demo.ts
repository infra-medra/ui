import { Component } from '@angular/core';
import { InplaceComponent, InplaceContentDirective, InplaceDisplayDirective } from '@medra.dev/ui';

@Component({
  selector: 'app-inplace-image-demo',
  imports: [InplaceComponent, InplaceContentDirective, InplaceDisplayDirective],
  templateUrl: './inplace-image.demo.html',
})
export class InplaceImageDemo {}
