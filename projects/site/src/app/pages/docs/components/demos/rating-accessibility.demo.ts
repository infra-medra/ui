import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RatingComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-rating-accessibility-demo',
  imports: [FormsModule, RatingComponent],
  templateUrl: './rating-accessibility.demo.html',
})
export class RatingAccessibilityDemo {
  protected readonly value = signal<number | null>(3);
}
