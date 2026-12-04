import { Component } from '@angular/core';
import { BreadcrumbComponent, type BreadcrumbItem } from '@medra.dev/ui';

@Component({
  selector: 'app-breadcrumb-router-demo',
  imports: [BreadcrumbComponent],
  templateUrl: './breadcrumb-router.demo.html',
})
export class BreadcrumbRouterDemo {
  protected readonly items: BreadcrumbItem[] = [
    { label: 'Docs', routerLink: '/docs' },
    { label: 'Getting started', routerLink: '/docs/getting-started/introduction' },
    { label: 'Breadcrumb' },
  ];
}
