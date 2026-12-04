import { Component, signal } from '@angular/core';
import { FormField, form, validate } from '@angular/forms/signals';
import { ButtonDirective, RatingComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-rating-signal-forms-demo',
  imports: [FormField, RatingComponent, ButtonDirective],
  templateUrl: './rating-signal-forms.demo.html',
})
export class RatingSignalFormsDemo {
  protected readonly model = signal<{ rating: number | null }>({ rating: null });
  protected readonly submitted = signal(false);
  protected readonly ratingForm = form(this.model, (path) => {
    validate(path.rating, ({ value }) => {
      if (this.submitted() && value() === null) {
        return { kind: 'required', message: 'Rating is required.' };
      }
      return undefined;
    });
  });

  protected onSubmit(event: Event): void {
    event.preventDefault();
    this.submitted.set(true);
  }
}
