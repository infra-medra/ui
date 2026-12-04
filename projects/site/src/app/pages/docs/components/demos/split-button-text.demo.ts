import { Component } from '@angular/core';
import { SplitButtonComponent, type MenuItem } from '@medra.dev/ui';

@Component({
  selector: 'app-split-button-text-demo',
  imports: [SplitButtonComponent],
  templateUrl: './split-button-text.demo.html',
})
export class SplitButtonTextDemo {
  protected readonly items: readonly MenuItem[] = [{ label: 'Update' }, { label: 'Delete' }];
}
