import { Component } from '@angular/core';
import { BreadcrumbComponent, type BreadcrumbItem } from '@medra.dev/ui';

@Component({
  selector: 'app-breadcrumb-separator-demo',
  imports: [BreadcrumbComponent],
  templateUrl: './breadcrumb-separator.demo.html',
})
export class BreadcrumbSeparatorDemo {
  protected readonly items: BreadcrumbItem[] = [
    { label: 'Docs', url: '/docs' },
    { label: 'Components', url: '/docs/getting-started/introduction' },
    { label: 'Breadcrumb' },
  ];
}
