import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { PasswordComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-password-reactive-forms-demo',
  imports: [ReactiveFormsModule, PasswordComponent],
  templateUrl: './password-reactive-forms.demo.html',
})
export class PasswordReactiveFormsDemo {
  protected readonly passwordControl = new FormControl('', { nonNullable: true });
}
