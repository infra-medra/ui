import { Component, signal } from '@angular/core';
import { PasswordComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-password-accessibility-demo',
  imports: [PasswordComponent],
  templateUrl: './password-accessibility.demo.html',
})
export class PasswordAccessibilityDemo {
  protected readonly value = signal('');
}
