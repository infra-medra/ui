import { Component } from '@angular/core';
import { BreadcrumbComponent, type BreadcrumbHomeItem, type BreadcrumbItem } from '@medra.dev/ui';

@Component({
  selector: 'app-breadcrumb-home-demo',
  imports: [BreadcrumbComponent],
  templateUrl: './breadcrumb-home.demo.html',
})
export class BreadcrumbHomeDemo {
  protected readonly home: BreadcrumbHomeItem = { url: '/' };
  protected readonly items: BreadcrumbItem[] = [
    { label: 'Settings', url: '/docs' },
    { label: 'Billing', url: '/docs/getting-started/introduction' },
    { label: 'Invoices' },
  ];
}
