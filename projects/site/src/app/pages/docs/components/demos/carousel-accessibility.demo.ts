import { Component } from '@angular/core';
import { ButtonDirective, CarouselComponent } from '@medra.dev/ui';

interface Member {
  readonly name: string;
  readonly role: string;
}

@Component({
  selector: 'app-carousel-accessibility-demo',
  imports: [ButtonDirective, CarouselComponent],
  templateUrl: './carousel-accessibility.demo.html',
})
export class CarouselAccessibilityDemo {
  protected readonly members: Member[] = [
    { name: 'Ana Silva', role: 'Design' },
    { name: 'Bruno Costa', role: 'Engineering' },
    { name: 'Carla Mendes', role: 'Research' },
    { name: 'Diego Rocha', role: 'Engineering' },
    { name: 'Elisa Prado', role: 'Product' },
    { name: 'Felipe Lima', role: 'Support' },
  ];
}
