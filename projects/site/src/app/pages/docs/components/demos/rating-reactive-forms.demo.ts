import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ButtonDirective, RatingComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-rating-reactive-forms-demo',
  imports: [ReactiveFormsModule, RatingComponent, ButtonDirective],
  templateUrl: './rating-reactive-forms.demo.html',
})
export class RatingReactiveFormsDemo {
  protected readonly form = new FormGroup({
    rating: new FormControl<number | null>(null, { validators: [Validators.required] }),
  });

  protected onSubmit(): void {
    this.form.markAllAsTouched();
  }
}
