import { Component } from '@angular/core';
import { GalleriaComponent } from '@medra.dev/ui';
import { GALLERIA_DEMO_PHOTOS } from './galleria-demo-data';

@Component({
  selector: 'app-galleria-indicators-demo',
  imports: [GalleriaComponent],
  templateUrl: './galleria-indicators.demo.html',
})
export class GalleriaIndicatorsDemo {
  protected readonly photos = GALLERIA_DEMO_PHOTOS;
}
