import { Component } from '@angular/core';
import { ButtonDirective, GalleriaComponent } from '@medra.dev/ui';
import { GALLERIA_DEMO_PHOTOS } from './galleria-demo-data';

@Component({
  selector: 'app-galleria-full-screen-demo',
  imports: [GalleriaComponent, ButtonDirective],
  templateUrl: './galleria-full-screen.demo.html',
})
export class GalleriaFullScreenDemo {
  protected readonly photos = GALLERIA_DEMO_PHOTOS;
  protected visible = false;
}
