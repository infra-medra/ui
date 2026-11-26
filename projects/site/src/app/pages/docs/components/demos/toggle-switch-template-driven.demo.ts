import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ButtonDirective, ToggleSwitchComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-toggle-switch-template-driven-demo',
  imports: [FormsModule, ToggleSwitchComponent, ButtonDirective],
  templateUrl: './toggle-switch-template-driven.demo.html',
})
export class ToggleSwitchTemplateDrivenDemo {
  protected readonly checked = signal(false);
  protected readonly submitted = signal(false);

  protected onSubmit(valid: boolean | null): void {
    this.submitted.set(true);
    if (valid) {
      this.submitted.set(false);
    }
  }
}
