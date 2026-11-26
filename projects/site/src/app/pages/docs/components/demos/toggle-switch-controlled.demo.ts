import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ButtonDirective, ToggleSwitchComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-toggle-switch-controlled-demo',
  imports: [FormsModule, ToggleSwitchComponent, ButtonDirective],
  templateUrl: './toggle-switch-controlled.demo.html',
})
export class ToggleSwitchControlledDemo {
  protected readonly checked = signal(false);

  protected toggle(): void {
    this.checked.update((value) => !value);
  }
}
