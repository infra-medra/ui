import { Component } from '@angular/core';
import { CardComponent, CardFooterDirective } from '@medra.dev/ui';

@Component({
  selector: 'app-card-basic-demo',
  imports: [CardComponent, CardFooterDirective],
  templateUrl: './card-basic.demo.html',
})
export class CardBasicDemo {}
