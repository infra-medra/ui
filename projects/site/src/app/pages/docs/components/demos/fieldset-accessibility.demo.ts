import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CheckboxComponent, FieldsetComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-fieldset-accessibility-demo',
  imports: [CheckboxComponent, FieldsetComponent, FormsModule],
  templateUrl: './fieldset-accessibility.demo.html',
})
export class FieldsetAccessibilityDemo {
  protected readonly channels = ['Email', 'Text message', 'Phone call'];
  protected readonly selected: Record<string, boolean> = { Email: true };
}
