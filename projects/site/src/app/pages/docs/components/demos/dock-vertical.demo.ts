import { Component } from '@angular/core';
import { DockComponent, type MenuItem } from '@medra.dev/ui';

@Component({
  selector: 'app-dock-vertical-demo',
  imports: [DockComponent],
  templateUrl: './dock-vertical.demo.html',
})
export class DockVerticalDemo {
  protected readonly leftItems: MenuItem[] = [
    { label: 'Home', icon: 'home' },
    { label: 'Files', icon: 'folder' },
    { label: 'Mail', icon: 'envelope' },
  ];
  protected readonly rightItems: MenuItem[] = [
    { label: 'Notifications', icon: 'bell' },
    { label: 'Favorites', icon: 'star' },
    { label: 'Settings', icon: 'cog-6-tooth' },
  ];
}
