import { Component } from '@angular/core';
import { ButtonDirective, MenuComponent, type MenuItem } from '@medra.dev/ui';

@Component({
  selector: 'app-menu-item-link-badge-demo',
  imports: [ButtonDirective, MenuComponent],
  templateUrl: './menu-item-link-badge.demo.html',
})
export class MenuItemLinkBadgeDemo {
  protected readonly items: MenuItem[] = [
    { label: 'Documentation', icon: 'fa-solid fa-file-lines', url: 'https://medra.dev', target: '_blank' },
    { label: 'What’s new', icon: 'fa-solid fa-bell', badge: 'New' },
    { label: 'Notifications', icon: 'fa-solid fa-envelope', badge: '3' },
  ];
}
