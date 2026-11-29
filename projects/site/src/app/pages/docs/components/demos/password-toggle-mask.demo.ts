import { Component, signal } from '@angular/core';
import { PasswordComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-password-toggle-mask-demo',
  imports: [PasswordComponent],
  templateUrl: './password-toggle-mask.demo.html',
})
export class PasswordToggleMaskDemo {
  protected readonly value = signal('hunter2');
}
