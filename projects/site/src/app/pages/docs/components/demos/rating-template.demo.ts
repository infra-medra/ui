import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IconComponent, RatingComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-rating-template-demo',
  imports: [FormsModule, RatingComponent, IconComponent],
  templateUrl: './rating-template.demo.html',
})
export class RatingTemplateDemo {
  protected readonly value = signal<number | null>(3);
}
