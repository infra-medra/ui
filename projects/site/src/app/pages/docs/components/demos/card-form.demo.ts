import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  ButtonDirective,
  CardComponent,
  CardFooterDirective,
  InputTextDirective,
} from '@medra.dev/ui';

@Component({
  selector: 'app-card-form-demo',
  imports: [ButtonDirective, CardComponent, CardFooterDirective, FormsModule, InputTextDirective],
  templateUrl: './card-form.demo.html',
})
export class CardFormDemo {
  protected email = '';
  protected password = '';
  protected readonly signedInAs = signal<string | null>(null);

  protected signIn(event: Event): void {
    event.preventDefault();
    if (this.email.trim()) {
      this.signedInAs.set(this.email.trim());
    }
  }
}
