import { Component } from '@angular/core';
import { GalleriaComponent } from '@medra.dev/ui';
import { GALLERIA_DEMO_PHOTOS } from './galleria-demo-data';

@Component({
  selector: 'app-galleria-position-demo',
  imports: [GalleriaComponent],
  templateUrl: './galleria-position.demo.html',
})
export class GalleriaPositionDemo {
  protected readonly photos = GALLERIA_DEMO_PHOTOS;
}
