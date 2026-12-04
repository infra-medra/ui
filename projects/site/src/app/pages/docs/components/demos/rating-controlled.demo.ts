import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ButtonDirective, RatingComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-rating-controlled-demo',
  imports: [FormsModule, RatingComponent, ButtonDirective],
  templateUrl: './rating-controlled.demo.html',
})
export class RatingControlledDemo {
  protected readonly value = signal<number | null>(2);
}
