import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { InputOtpComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-input-otp-integer-only-demo',
  imports: [FormsModule, InputOtpComponent],
  templateUrl: './input-otp-integer-only.demo.html',
})
export class InputOtpIntegerOnlyDemo {
  protected readonly numericValue = signal('');
  protected readonly alphaValue = signal('');
}
