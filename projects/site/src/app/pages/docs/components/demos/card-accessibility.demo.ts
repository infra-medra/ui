import { Component } from '@angular/core';
import { CardComponent, CardTitleDirective } from '@medra.dev/ui';

@Component({
  selector: 'app-card-accessibility-demo',
  imports: [CardComponent, CardTitleDirective],
  templateUrl: './card-accessibility.demo.html',
})
export class CardAccessibilityDemo {}
