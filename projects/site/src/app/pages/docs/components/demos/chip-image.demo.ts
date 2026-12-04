import { Component } from '@angular/core';
import { ChipComponent } from '@medra.dev/ui';
import { CAMILA_PHOTO, DIEGO_PHOTO } from './avatar-demo-images';

@Component({
  selector: 'app-chip-image-demo',
  imports: [ChipComponent],
  templateUrl: './chip-image.demo.html',
})
export class ChipImageDemo {
  protected readonly camilaPhoto = CAMILA_PHOTO;
  protected readonly diegoPhoto = DIEGO_PHOTO;
  /** Deliberately unreachable — demonstrates automatic fallback to `icon`. */
  protected readonly brokenImageUrl = '/missing-chip.png';
}
