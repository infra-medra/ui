import { Component } from '@angular/core';
import { ImageCompareComponent } from '@medra.dev/ui';
import { GARDEN_SUMMER, GARDEN_WINTER } from './image-compare-scenes';

@Component({
  selector: 'app-image-compare-accessibility-demo',
  imports: [ImageCompareComponent],
  templateUrl: './image-compare-accessibility.demo.html',
})
export class ImageCompareAccessibilityDemo {
  protected readonly beforeSrc = GARDEN_WINTER;
  protected readonly afterSrc = GARDEN_SUMMER;
}
