import { Component } from '@angular/core';
import { SplitButtonComponent, type MenuItem } from '@medra.dev/ui';

@Component({
  selector: 'app-split-button-accessibility-demo',
  imports: [SplitButtonComponent],
  templateUrl: './split-button-accessibility.demo.html',
})
export class SplitButtonAccessibilityDemo {
  protected readonly items: readonly MenuItem[] = [{ label: 'Profile' }, { label: 'Sign out' }];
}
