import { Component } from '@angular/core';
import { SplitButtonComponent, type MenuItem } from '@medra.dev/ui';

@Component({
  selector: 'app-split-button-disabled-demo',
  imports: [SplitButtonComponent],
  templateUrl: './split-button-disabled.demo.html',
})
export class SplitButtonDisabledDemo {
  protected readonly items: readonly MenuItem[] = [{ label: 'Update' }, { label: 'Delete' }];
}
