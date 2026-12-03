import { Component } from '@angular/core';
import { ImageComponent } from '@medra.dev/ui';
import { FOREST } from './image-scenes';

@Component({
  selector: 'app-image-lazy-demo',
  imports: [ImageComponent],
  templateUrl: './image-lazy.demo.html',
})
export class ImageLazyDemo {
  protected readonly forest = FOREST;
}
