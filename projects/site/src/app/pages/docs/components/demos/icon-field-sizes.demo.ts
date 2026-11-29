import { Component } from '@angular/core';
import { IconComponent, IconFieldComponent, IconFieldIconDirective, InputTextDirective } from '@medra.dev/ui';

@Component({
  selector: 'app-icon-field-sizes-demo',
  imports: [IconFieldComponent, IconFieldIconDirective, IconComponent, InputTextDirective],
  templateUrl: './icon-field-sizes.demo.html',
})
export class IconFieldSizesDemo {}
