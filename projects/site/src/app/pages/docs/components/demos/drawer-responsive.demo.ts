import { Component, signal } from '@angular/core';
import {
  ButtonDirective,
  CheckboxComponent,
  DrawerComponent,
  InputTextDirective,
} from '@medra.dev/ui';

@Component({
  selector: 'app-drawer-responsive-demo',
  imports: [ButtonDirective, CheckboxComponent, DrawerComponent, InputTextDirective],
  templateUrl: './drawer-responsive.demo.html',
})
export class DrawerResponsiveDemo {
  protected readonly visible = signal(false);
}
