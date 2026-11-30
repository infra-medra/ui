import { Component, signal } from '@angular/core';
import { ButtonDirective, DrawerComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-drawer-non-modal-demo',
  imports: [ButtonDirective, DrawerComponent],
  templateUrl: './drawer-non-modal.demo.html',
})
export class DrawerNonModalDemo {
  protected readonly visible = signal(false);
}
