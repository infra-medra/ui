import { Component } from '@angular/core';
import { BlockUiComponent, ProgressSpinnerComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-block-ui-template-demo',
  imports: [BlockUiComponent, ProgressSpinnerComponent],
  templateUrl: './block-ui-template.demo.html',
})
export class BlockUiTemplateDemo {}
