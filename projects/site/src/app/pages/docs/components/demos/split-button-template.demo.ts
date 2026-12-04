import { Component } from '@angular/core';
import { IconComponent, SplitButtonComponent, type MenuItem } from '@medra.dev/ui';

@Component({
  selector: 'app-split-button-template-demo',
  imports: [SplitButtonComponent, IconComponent],
  templateUrl: './split-button-template.demo.html',
})
export class SplitButtonTemplateDemo {
  protected readonly items: readonly MenuItem[] = [{ label: 'Update' }, { label: 'Delete' }];
}
