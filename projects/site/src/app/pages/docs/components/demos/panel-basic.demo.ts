import { Component } from '@angular/core';
import { PanelComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-panel-basic-demo',
  imports: [PanelComponent],
  templateUrl: './panel-basic.demo.html',
})
export class PanelBasicDemo {
  protected readonly lines = [
    { label: 'Subtotal', amount: '$136.00' },
    { label: 'Shipping', amount: '$5.00' },
    { label: 'Tax', amount: '$7.00' },
  ];
}
