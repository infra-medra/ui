import { Component } from '@angular/core';
import { SplitButtonComponent, type MenuItem } from '@medra.dev/ui';

@Component({
  selector: 'app-split-button-outlined-demo',
  imports: [SplitButtonComponent],
  templateUrl: './split-button-outlined.demo.html',
})
export class SplitButtonOutlinedDemo {
  protected readonly items: readonly MenuItem[] = [{ label: 'Update' }, { label: 'Delete' }];
}
