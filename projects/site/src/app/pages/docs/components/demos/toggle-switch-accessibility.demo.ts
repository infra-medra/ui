import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ToggleSwitchComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-toggle-switch-accessibility-demo',
  imports: [FormsModule, ToggleSwitchComponent],
  templateUrl: './toggle-switch-accessibility.demo.html',
})
export class ToggleSwitchAccessibilityDemo {
  protected readonly checked = signal(false);
}
