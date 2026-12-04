import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ButtonDirective, InputOtpComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-input-otp-template-driven-demo',
  imports: [FormsModule, InputOtpComponent, ButtonDirective],
  templateUrl: './input-otp-template-driven.demo.html',
})
export class InputOtpTemplateDrivenDemo {
  protected readonly code = signal('');
  protected readonly submitted = signal(false);

  protected onSubmit(): void {
    this.submitted.set(true);
  }
}
