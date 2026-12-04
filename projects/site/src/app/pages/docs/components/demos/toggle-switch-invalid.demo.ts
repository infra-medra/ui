import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ToggleSwitchComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-toggle-switch-invalid-demo',
  imports: [FormsModule, ToggleSwitchComponent],
  templateUrl: './toggle-switch-invalid.demo.html',
})
export class ToggleSwitchInvalidDemo {
  protected readonly checked = signal(false);
}
