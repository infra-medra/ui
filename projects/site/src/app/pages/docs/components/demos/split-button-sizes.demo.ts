import { Component } from '@angular/core';
import { SplitButtonComponent, type MenuItem } from '@medra.dev/ui';

@Component({
  selector: 'app-split-button-sizes-demo',
  imports: [SplitButtonComponent],
  templateUrl: './split-button-sizes.demo.html',
})
export class SplitButtonSizesDemo {
  protected readonly items: readonly MenuItem[] = [{ label: 'Update' }, { label: 'Delete' }];
}
