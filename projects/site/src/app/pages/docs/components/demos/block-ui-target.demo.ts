import { Component, signal } from '@angular/core';
import { BlockUiComponent, ButtonDirective } from '@medra.dev/ui';

@Component({
  selector: 'app-block-ui-target-demo',
  imports: [BlockUiComponent, ButtonDirective],
  templateUrl: './block-ui-target.demo.html',
})
export class BlockUiTargetDemo {
  protected readonly blocked = signal(false);
}
