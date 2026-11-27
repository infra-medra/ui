import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { InputOtpComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-input-otp-mask-demo',
  imports: [FormsModule, InputOtpComponent],
  templateUrl: './input-otp-mask.demo.html',
})
export class InputOtpMaskDemo {
  protected readonly value = signal('');
}
