import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RatingComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-rating-vertical-demo',
  imports: [FormsModule, RatingComponent],
  templateUrl: './rating-vertical.demo.html',
})
export class RatingVerticalDemo {
  protected readonly value = signal<number | null>(3);
}
