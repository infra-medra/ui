import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ToggleButtonComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-toggle-button-template-driven-demo',
  imports: [FormsModule, ToggleButtonComponent],
  templateUrl: './toggle-button-template-driven.demo.html',
})
export class ToggleButtonTemplateDrivenDemo {
  protected checked = false;
}
