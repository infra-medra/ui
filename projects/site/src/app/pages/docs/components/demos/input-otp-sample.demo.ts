import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ButtonDirective, InputOtpComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-input-otp-sample-demo',
  imports: [FormsModule, InputOtpComponent, ButtonDirective],
  templateUrl: './input-otp-sample.demo.html',
})
export class InputOtpSampleDemo {
  protected readonly code = signal('');
  protected readonly status = signal('');

  protected resend(): void {
    this.code.set('');
    this.status.set('A new code has been sent.');
  }

  protected submit(): void {
    this.status.set(this.code().length === 6 ? `Verified code ${this.code()}.` : 'Please enter all 6 digits.');
  }
}
