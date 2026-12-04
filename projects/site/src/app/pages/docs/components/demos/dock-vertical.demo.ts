import { Component } from '@angular/core';
import { DockComponent, type MenuItem } from '@medra.dev/ui';

@Component({
  selector: 'app-dock-vertical-demo',
  imports: [DockComponent],
  templateUrl: './dock-vertical.demo.html',
})
export class DockVerticalDemo {
  protected readonly leftItems: MenuItem[] = [
    { label: 'Home', icon: 'fa-solid fa-house' },
    { label: 'Files', icon: 'fa-solid fa-folder' },
    { label: 'Mail', icon: 'fa-solid fa-envelope' },
  ];
  protected readonly rightItems: MenuItem[] = [
    { label: 'Notifications', icon: 'fa-solid fa-bell' },
    { label: 'Favorites', icon: 'fa-solid fa-star' },
    { label: 'Settings', icon: 'fa-solid fa-gear' },
  ];
}
