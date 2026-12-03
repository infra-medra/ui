import { Component } from '@angular/core';
import { ImageComponent } from '@medra.dev/ui';
import { LIGHTHOUSE } from './image-scenes';

@Component({
  selector: 'app-image-preview-demo',
  imports: [ImageComponent],
  templateUrl: './image-preview.demo.html',
})
export class ImagePreviewDemo {
  protected readonly lighthouse = LIGHTHOUSE;
}
