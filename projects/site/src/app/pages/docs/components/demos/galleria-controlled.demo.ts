import { Component } from '@angular/core';
import { ButtonDirective, GalleriaComponent } from '@medra.dev/ui';
import { GALLERIA_DEMO_PHOTOS } from './galleria-demo-data';

@Component({
  selector: 'app-galleria-controlled-demo',
  imports: [GalleriaComponent, ButtonDirective],
  templateUrl: './galleria-controlled.demo.html',
})
export class GalleriaControlledDemo {
  protected readonly photos = GALLERIA_DEMO_PHOTOS;
  protected activeIndex = 0;

  protected prev(): void {
    this.activeIndex = (this.activeIndex - 1 + this.photos.length) % this.photos.length;
  }

  protected next(): void {
    this.activeIndex = (this.activeIndex + 1) % this.photos.length;
  }
}
