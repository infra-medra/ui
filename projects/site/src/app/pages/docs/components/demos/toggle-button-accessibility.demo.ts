import { Component, signal } from '@angular/core';
import { ToggleButtonComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-toggle-button-accessibility-demo',
  imports: [ToggleButtonComponent],
  templateUrl: './toggle-button-accessibility.demo.html',
})
export class ToggleButtonAccessibilityDemo {
  protected readonly checked = signal(false);
}
