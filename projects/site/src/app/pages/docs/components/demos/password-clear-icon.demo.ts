import { Component, signal } from '@angular/core';
import { PasswordComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-password-clear-icon-demo',
  imports: [PasswordComponent],
  templateUrl: './password-clear-icon.demo.html',
})
export class PasswordClearIconDemo {
  protected readonly value = signal('');
}
