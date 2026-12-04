import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ToggleSwitchComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-toggle-switch-disabled-demo',
  imports: [FormsModule, ToggleSwitchComponent],
  templateUrl: './toggle-switch-disabled.demo.html',
})
export class ToggleSwitchDisabledDemo {
  protected readonly checked = signal(true);
}
