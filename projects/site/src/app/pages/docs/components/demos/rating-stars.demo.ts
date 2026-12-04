import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RatingComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-rating-stars-demo',
  imports: [FormsModule, RatingComponent],
  templateUrl: './rating-stars.demo.html',
})
export class RatingStarsDemo {
  protected readonly value = signal<number | null>(5);
}
