import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ButtonDirective, KnobComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-knob-reactive-forms-demo',
  imports: [ReactiveFormsModule, KnobComponent, ButtonDirective],
  templateUrl: './knob-reactive-forms.demo.html',
})
export class KnobReactiveFormsDemo {
  private readonly fb = inject(FormBuilder);

  protected readonly form = this.fb.group({
    value: this.fb.nonNullable.control(0, Validators.min(10)),
  });

  protected submitted = false;

  protected onSubmit(): void {
    this.submitted = true;
    this.form.markAllAsTouched();
  }
}
