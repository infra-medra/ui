import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { InputOtpComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-input-otp-accessibility-demo',
  imports: [FormsModule, InputOtpComponent],
  templateUrl: './input-otp-accessibility.demo.html',
})
export class InputOtpAccessibilityDemo {
  protected readonly code = signal('');
}
