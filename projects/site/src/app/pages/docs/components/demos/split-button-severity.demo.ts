import { Component } from '@angular/core';
import { SplitButtonComponent, type MenuItem } from '@medra.dev/ui';

@Component({
  selector: 'app-split-button-severity-demo',
  imports: [SplitButtonComponent],
  templateUrl: './split-button-severity.demo.html',
})
export class SplitButtonSeverityDemo {
  protected readonly items: readonly MenuItem[] = [{ label: 'Update' }, { label: 'Delete' }];
}
