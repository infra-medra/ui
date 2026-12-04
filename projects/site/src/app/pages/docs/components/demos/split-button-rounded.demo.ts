import { Component } from '@angular/core';
import { SplitButtonComponent, type MenuItem } from '@medra.dev/ui';

@Component({
  selector: 'app-split-button-rounded-demo',
  imports: [SplitButtonComponent],
  templateUrl: './split-button-rounded.demo.html',
})
export class SplitButtonRoundedDemo {
  protected readonly items: readonly MenuItem[] = [{ label: 'Update' }, { label: 'Delete' }];
}
