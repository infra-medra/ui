import { Component, signal } from '@angular/core';
import { BlockUiComponent, ButtonDirective } from '@medra.dev/ui';

@Component({
  selector: 'app-block-ui-basic-demo',
  imports: [BlockUiComponent, ButtonDirective],
  templateUrl: './block-ui-basic.demo.html',
})
export class BlockUiBasicDemo {
  protected readonly blocked = signal(false);
}
