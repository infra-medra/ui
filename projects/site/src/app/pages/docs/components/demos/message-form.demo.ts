import { Component, computed, signal } from '@angular/core';
import { ButtonDirective, InputTextDirective, MessageComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-message-form-demo',
  imports: [ButtonDirective, InputTextDirective, MessageComponent],
  templateUrl: './message-form.demo.html',
})
export class MessageFormDemo {
  protected readonly email = signal('');
  protected readonly submitted = signal(false);
  protected readonly showError = computed(() => this.submitted() && !this.email().trim());

  protected onInput(event: Event): void {
    this.email.set((event.target as HTMLInputElement).value);
  }
}
