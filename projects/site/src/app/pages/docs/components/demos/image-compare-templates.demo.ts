import { Component } from '@angular/core';
import { ImageCompareComponent } from '@medra.dev/ui';
import { ROOM_EMPTY, ROOM_FURNISHED } from './image-compare-scenes';

@Component({
  selector: 'app-image-compare-templates-demo',
  imports: [ImageCompareComponent],
  templateUrl: './image-compare-templates.demo.html',
})
export class ImageCompareTemplatesDemo {
  protected readonly beforeSrc = ROOM_EMPTY;
  protected readonly afterSrc = ROOM_FURNISHED;
}
