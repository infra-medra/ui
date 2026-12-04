import { Component, signal } from '@angular/core';
import { ButtonDirective, DrawerComponent, IconComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-drawer-headless-demo',
  imports: [ButtonDirective, DrawerComponent, IconComponent],
  templateUrl: './drawer-headless.demo.html',
})
export class DrawerHeadlessDemo {
  protected readonly visible = signal(false);
}
