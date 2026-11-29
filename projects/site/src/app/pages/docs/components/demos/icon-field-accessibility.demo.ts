import { Component } from '@angular/core';
import { IconComponent, IconFieldComponent, IconFieldIconDirective, InputTextDirective } from '@medra.dev/ui';

@Component({
  selector: 'app-icon-field-accessibility-demo',
  imports: [IconFieldComponent, IconFieldIconDirective, IconComponent, InputTextDirective],
  templateUrl: './icon-field-accessibility.demo.html',
})
export class IconFieldAccessibilityDemo {}
