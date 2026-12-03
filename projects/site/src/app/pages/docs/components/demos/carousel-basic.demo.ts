import { Component } from '@angular/core';
import { CarouselComponent } from '@medra.dev/ui';

interface Product {
  readonly name: string;
  readonly category: string;
  readonly price: string;
}

@Component({
  selector: 'app-carousel-basic-demo',
  imports: [CarouselComponent],
  templateUrl: './carousel-basic.demo.html',
})
export class CarouselBasicDemo {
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
}
