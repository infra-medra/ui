import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { InputOtpComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-input-otp-filled-demo',
  imports: [FormsModule, InputOtpComponent],
  templateUrl: './input-otp-filled.demo.html',
})
export class InputOtpFilledDemo {
  protected readonly value = signal('');
}
