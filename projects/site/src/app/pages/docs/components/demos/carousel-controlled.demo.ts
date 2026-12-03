import { Component, signal } from '@angular/core';
import { ButtonDirective, CarouselComponent } from '@medra.dev/ui';

interface Product {
  readonly name: string;
  readonly category: string;
  readonly price: string;
}

@Component({
  selector: 'app-carousel-controlled-demo',
  imports: [ButtonDirective, CarouselComponent],
  templateUrl: './carousel-controlled.demo.html',
})
export class CarouselControlledDemo {
  protected readonly products: Product[] = [
    { name: 'Hand plane', category: 'Woodworking', price: '$38' },
    { name: 'Coping saw', category: 'Woodworking', price: '$14' },
    { name: 'Digital caliper', category: 'Measuring', price: '$22' },
    { name: 'Bench vise', category: 'Fixturing', price: '$61' },
    { name: 'Rotary tool', category: 'Power tools', price: '$47' },
    { name: 'Feather boards', category: 'Fixturing', price: '$19' },
  ];

  protected readonly page = signal(0);
}
