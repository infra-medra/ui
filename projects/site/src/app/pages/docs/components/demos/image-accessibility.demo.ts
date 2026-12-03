import { Component } from '@angular/core';
import { ImageComponent } from '@medra.dev/ui';
import { GARDEN } from './image-scenes';

@Component({
  selector: 'app-image-accessibility-demo',
  imports: [ImageComponent],
  templateUrl: './image-accessibility.demo.html',
})
export class ImageAccessibilityDemo {
  protected readonly garden = GARDEN;
}
