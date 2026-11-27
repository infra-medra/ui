import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ButtonDirective, RatingComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-rating-template-driven-demo',
  imports: [FormsModule, RatingComponent, ButtonDirective],
  templateUrl: './rating-template-driven.demo.html',
})
export class RatingTemplateDrivenDemo {
  protected readonly rating = signal<number | null>(null);
  protected readonly submitted = signal(false);

  protected onSubmit(): void {
    this.submitted.set(true);
  }
}
