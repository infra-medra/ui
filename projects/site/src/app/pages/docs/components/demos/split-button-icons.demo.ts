import { Component } from '@angular/core';
import { SplitButtonComponent, type MenuItem } from '@medra.dev/ui';

@Component({
  selector: 'app-split-button-icons-demo',
  imports: [SplitButtonComponent],
  templateUrl: './split-button-icons.demo.html',
})
export class SplitButtonIconsDemo {
  protected readonly items: readonly MenuItem[] = [
    { label: 'Update', icon: 'fa-solid fa-pencil' },
    { label: 'Delete', icon: 'fa-solid fa-trash' },
  ];
}
