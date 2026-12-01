import { Component, signal } from '@angular/core';
import { BlockUiComponent, ButtonDirective } from '@medra.dev/ui';

@Component({
  selector: 'app-block-ui-full-screen-demo',
  imports: [BlockUiComponent, ButtonDirective],
  templateUrl: './block-ui-full-screen.demo.html',
})
export class BlockUiFullScreenDemo {
  protected readonly blocked = signal(false);

  protected block(): void {
    this.blocked.set(true);
    setTimeout(() => this.blocked.set(false), 2000);
  }
}
