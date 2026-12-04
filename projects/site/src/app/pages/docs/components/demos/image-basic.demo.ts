import { Component } from '@angular/core';
import { ImageComponent } from '@medra.dev/ui';
import { LAKE } from './image-scenes';

@Component({
  selector: 'app-image-basic-demo',
  imports: [ImageComponent],
  templateUrl: './image-basic.demo.html',
})
export class ImageBasicDemo {
  protected readonly lake = LAKE;
}
