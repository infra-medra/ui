import { Component, signal } from '@angular/core';
import { ButtonDirective, ImageCompareComponent } from '@medra.dev/ui';
import { ROOM_EMPTY, ROOM_FURNISHED } from './image-compare-scenes';

@Component({
  selector: 'app-image-compare-controlled-demo',
  imports: [ButtonDirective, ImageCompareComponent],
  templateUrl: './image-compare-controlled.demo.html',
})
export class ImageCompareControlledDemo {
  protected readonly beforeSrc = ROOM_EMPTY;
  protected readonly afterSrc = ROOM_FURNISHED;
  protected readonly position = signal(50);
}
