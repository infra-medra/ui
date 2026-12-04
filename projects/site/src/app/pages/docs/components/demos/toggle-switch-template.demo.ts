import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ToggleSwitchComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-toggle-switch-template-demo',
  imports: [FormsModule, ToggleSwitchComponent],
  templateUrl: './toggle-switch-template.demo.html',
})
export class ToggleSwitchTemplateDemo {
  protected readonly checked = signal(false);
}
