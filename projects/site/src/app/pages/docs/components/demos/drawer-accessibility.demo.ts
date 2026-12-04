import { Component, signal } from '@angular/core';
import { ButtonDirective, DrawerComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-drawer-accessibility-demo',
  imports: [ButtonDirective, DrawerComponent],
  templateUrl: './drawer-accessibility.demo.html',
})
export class DrawerAccessibilityDemo {
  protected readonly visible = signal(false);
}
