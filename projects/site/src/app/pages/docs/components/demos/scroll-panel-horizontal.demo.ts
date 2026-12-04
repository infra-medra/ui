import { Component } from '@angular/core';
import { ScrollPanelComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-scroll-panel-horizontal-demo',
  imports: [ScrollPanelComponent],
  templateUrl: './scroll-panel-horizontal.demo.html',
})
export class ScrollPanelHorizontalDemo {
  protected readonly products = [
    'Linen shirt',
    'Canvas tote',
    'Wool scarf',
    'Leather belt',
    'Cotton socks',
    'Rain jacket',
    'Knit beanie',
    'Denim apron',
  ];
}
