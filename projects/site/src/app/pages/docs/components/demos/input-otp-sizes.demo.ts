import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { InputOtpComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-input-otp-sizes-demo',
  imports: [FormsModule, InputOtpComponent],
  templateUrl: './input-otp-sizes.demo.html',
})
export class InputOtpSizesDemo {
  protected readonly small = signal('');
  protected readonly medium = signal('');
  protected readonly large = signal('');
}
