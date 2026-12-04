import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ButtonDirective, InputOtpComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-input-otp-controlled-demo',
  imports: [FormsModule, InputOtpComponent, ButtonDirective],
  templateUrl: './input-otp-controlled.demo.html',
})
export class InputOtpControlledDemo {
  protected readonly value = signal('');
}
