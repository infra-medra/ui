import { Component } from '@angular/core';
import { GalleriaComponent } from '@medra.dev/ui';
import { GALLERIA_DEMO_PHOTOS } from './galleria-demo-data';

@Component({
  selector: 'app-galleria-accessibility-demo',
  imports: [GalleriaComponent],
  templateUrl: './galleria-accessibility.demo.html',
})
export class GalleriaAccessibilityDemo {
  protected readonly photos = GALLERIA_DEMO_PHOTOS;
}
