import { Component } from '@angular/core';
import { GalleriaComponent } from '@medra.dev/ui';
import { GALLERIA_DEMO_PHOTOS } from './galleria-demo-data';

@Component({
  selector: 'app-galleria-hover-event-demo',
  imports: [GalleriaComponent],
  templateUrl: './galleria-hover-event.demo.html',
})
export class GalleriaHoverEventDemo {
  protected readonly photos = GALLERIA_DEMO_PHOTOS;
}
