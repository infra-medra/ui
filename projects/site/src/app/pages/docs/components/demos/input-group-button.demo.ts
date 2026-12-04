import { Component, signal } from '@angular/core';
import { ButtonDirective, InputGroupComponent, InputTextDirective } from '@medra.dev/ui';

@Component({
  selector: 'app-input-group-button-demo',
  imports: [InputGroupComponent, InputTextDirective, ButtonDirective],
  templateUrl: './input-group-button.demo.html',
})
export class InputGroupButtonDemo {
  protected readonly query = signal('');
  protected readonly submitted = signal('');

  protected onInput(event: Event): void {
    this.query.set((event.target as HTMLInputElement).value);
  }

  protected search(): void {
    this.submitted.set(this.query());
  }
}
