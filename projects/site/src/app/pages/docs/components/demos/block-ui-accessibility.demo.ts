import { Component } from '@angular/core';
import { BlockUiComponent, InputTextDirective } from '@medra.dev/ui';

@Component({
  selector: 'app-block-ui-accessibility-demo',
  imports: [BlockUiComponent, InputTextDirective],
  templateUrl: './block-ui-accessibility.demo.html',
})
export class BlockUiAccessibilityDemo {}
