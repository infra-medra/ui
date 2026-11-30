import { Component, signal } from '@angular/core';
import { ButtonDirective, DrawerComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-drawer-full-screen-demo',
  imports: [ButtonDirective, DrawerComponent],
  templateUrl: './drawer-full-screen.demo.html',
})
export class DrawerFullScreenDemo {
  protected readonly visible = signal(false);
}
