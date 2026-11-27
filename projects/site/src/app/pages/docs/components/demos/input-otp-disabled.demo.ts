import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { InputOtpComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-input-otp-disabled-demo',
  imports: [FormsModule, InputOtpComponent],
  templateUrl: './input-otp-disabled.demo.html',
})
export class InputOtpDisabledDemo {}
