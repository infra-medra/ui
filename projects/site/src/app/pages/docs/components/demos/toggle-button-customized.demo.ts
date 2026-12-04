import { Component, signal } from '@angular/core';
import { ToggleButtonComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-toggle-button-customized-demo',
  imports: [ToggleButtonComponent],
  templateUrl: './toggle-button-customized.demo.html',
})
export class ToggleButtonCustomizedDemo {
  protected readonly checked = signal(false);
}
