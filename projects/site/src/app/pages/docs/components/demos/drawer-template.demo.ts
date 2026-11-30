import { Component, signal } from '@angular/core';
import { AvatarComponent, ButtonDirective, DrawerComponent, IconComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-drawer-template-demo',
  imports: [AvatarComponent, ButtonDirective, DrawerComponent, IconComponent],
  templateUrl: './drawer-template.demo.html',
})
export class DrawerTemplateDemo {
  protected readonly visible = signal(false);
}
