import { Component } from '@angular/core';
import { CarouselComponent, type CarouselResponsiveOption } from '@medra.dev/ui';

interface Product {
  readonly name: string;
  readonly category: string;
  readonly price: string;
}

@Component({
  selector: 'app-carousel-responsive-demo',
  imports: [CarouselComponent],
  templateUrl: './carousel-responsive.demo.html',
})
export class CarouselResponsiveDemo {
  protected readonly products: Product[] = [
    { name: 'Hand plane', category: 'Woodworking', price: '$38' },
    { name: 'Coping saw', category: 'Woodworking', price: '$14' },
    { name: 'Digital caliper', category: 'Measuring', price: '$22' },
    { name: 'Bench vise', category: 'Fixturing', price: '$61' },
    { name: 'Rotary tool', category: 'Power tools', price: '$47' },
    { name: 'Feather boards', category: 'Fixturing', price: '$19' },
    { name: 'Dovetail jig', category: 'Woodworking', price: '$85' },
    { name: 'Cordless drill', category: 'Power tools', price: '$96' },
    { name: 'Marking gauge', category: 'Measuring', price: '$17' },
  ];

  protected readonly responsiveOptions: readonly CarouselResponsiveOption[] = [
    { breakpoint: '1024px', numVisible: 2, numScroll: 2 },
    { breakpoint: '768px', numVisible: 1, numScroll: 1 },
  ];
}
