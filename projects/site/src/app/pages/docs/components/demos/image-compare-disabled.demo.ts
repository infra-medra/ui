import { Component } from '@angular/core';
import { ImageCompareComponent } from '@medra.dev/ui';
import { ROOM_EMPTY, ROOM_FURNISHED } from './image-compare-scenes';

@Component({
  selector: 'app-image-compare-disabled-demo',
  imports: [ImageCompareComponent],
  templateUrl: './image-compare-disabled.demo.html',
})
export class ImageCompareDisabledDemo {
  protected readonly beforeSrc = ROOM_EMPTY;
  protected readonly afterSrc = ROOM_FURNISHED;
}
