import { Component } from '@angular/core';
import { ImageComponent } from '@medra.dev/ui';
import { SKYLINE_THUMB, SKYLINE_LARGE } from './image-scenes';

@Component({
  selector: 'app-image-preview-source-demo',
  imports: [ImageComponent],
  templateUrl: './image-preview-source.demo.html',
})
export class ImagePreviewSourceDemo {
  protected readonly thumbnail = SKYLINE_THUMB;
  protected readonly largeImage = SKYLINE_LARGE;
}
