import { Component } from '@angular/core';
import { ImageCompareComponent } from '@medra.dev/ui';
import { GARDEN_SUMMER, GARDEN_WINTER } from './image-compare-scenes';

@Component({
  selector: 'app-image-compare-responsive-demo',
  imports: [ImageCompareComponent],
  templateUrl: './image-compare-responsive.demo.html',
})
export class ImageCompareResponsiveDemo {
  protected readonly beforeSrc = GARDEN_WINTER;
  protected readonly afterSrc = GARDEN_SUMMER;
}
