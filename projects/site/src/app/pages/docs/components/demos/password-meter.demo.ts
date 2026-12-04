import { Component, signal } from '@angular/core';
import { PasswordComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-password-meter-demo',
  imports: [PasswordComponent],
  templateUrl: './password-meter.demo.html',
})
export class PasswordMeterDemo {
  protected readonly value = signal('');
}
