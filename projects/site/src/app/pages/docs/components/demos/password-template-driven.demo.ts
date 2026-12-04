import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PasswordComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-password-template-driven-demo',
  imports: [FormsModule, PasswordComponent],
  templateUrl: './password-template-driven.demo.html',
})
export class PasswordTemplateDrivenDemo {
  protected password = '';
}
