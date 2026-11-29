import { Component } from '@angular/core';
import { GalleriaComponent } from '@medra.dev/ui';
import { GALLERIA_DEMO_PHOTOS } from './galleria-demo-data';

@Component({
  selector: 'app-galleria-navigator-demo',
  imports: [GalleriaComponent],
  templateUrl: './galleria-navigator.demo.html',
})
export class GalleriaNavigatorDemo {
  protected readonly photos = GALLERIA_DEMO_PHOTOS;
}
