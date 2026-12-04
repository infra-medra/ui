import { Component } from '@angular/core';
import { GalleriaComponent, type GalleriaResponsiveOption } from '@medra.dev/ui';
import { GALLERIA_DEMO_PHOTOS } from './galleria-demo-data';

@Component({
  selector: 'app-galleria-responsive-demo',
  imports: [GalleriaComponent],
  templateUrl: './galleria-responsive.demo.html',
})
export class GalleriaResponsiveDemo {
  protected readonly photos = GALLERIA_DEMO_PHOTOS;
  protected readonly responsiveOptions: GalleriaResponsiveOption[] = [
    { breakpoint: '1024px', numVisible: 4 },
    { breakpoint: '768px', numVisible: 3 },
    { breakpoint: '560px', numVisible: 2 },
  ];
}
