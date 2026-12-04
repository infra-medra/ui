import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { InputOtpComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-input-otp-template-demo',
  imports: [FormsModule, InputOtpComponent],
  templateUrl: './input-otp-template.demo.html',
})
export class InputOtpTemplateDemo {
  protected readonly value = signal('');
}
