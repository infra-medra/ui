import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { InputChipsComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-input-chips-reactive-forms-demo',
  imports: [ReactiveFormsModule, InputChipsComponent],
  templateUrl: './input-chips-reactive-forms.demo.html',
})
export class InputChipsReactiveFormsDemo {
  protected readonly tagsControl = new FormControl<readonly string[]>(['reactive'], { nonNullable: true });
}
