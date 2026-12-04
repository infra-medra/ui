import { Component } from '@angular/core';
import {
  BadgeComponent,
  BreadcrumbComponent,
  IconComponent,
  type BreadcrumbItem,
} from '@medra.dev/ui';

@Component({
  selector: 'app-breadcrumb-template-demo',
  imports: [BadgeComponent, BreadcrumbComponent, IconComponent],
  templateUrl: './breadcrumb-template.demo.html',
})
export class BreadcrumbTemplateDemo {
  protected readonly items: BreadcrumbItem[] = [
    { label: 'Mail', url: '/docs', icon: 'fa-solid fa-envelope' },
    { label: 'Folders', url: '/docs/getting-started/introduction', icon: 'fa-solid fa-folder' },
    { label: 'Unread', icon: 'fa-solid fa-bell' },
  ];
  protected readonly counts: Readonly<Record<string, number>> = { Unread: 12 };
}
