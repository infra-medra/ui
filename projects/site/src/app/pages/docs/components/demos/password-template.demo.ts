import { Component, signal } from '@angular/core';
import { PasswordComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-password-template-demo',
  imports: [PasswordComponent],
  templateUrl: './password-template.demo.html',
})
export class PasswordTemplateDemo {
  protected readonly value = signal('');
}
