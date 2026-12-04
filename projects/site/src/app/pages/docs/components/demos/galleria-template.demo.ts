import { Component } from '@angular/core';
import { GalleriaComponent } from '@medra.dev/ui';
import { GALLERIA_DEMO_PHOTOS } from './galleria-demo-data';

@Component({
  selector: 'app-galleria-template-demo',
  imports: [GalleriaComponent],
  templateUrl: './galleria-template.demo.html',
})
export class GalleriaTemplateDemo {
  protected readonly photos = GALLERIA_DEMO_PHOTOS;
}
