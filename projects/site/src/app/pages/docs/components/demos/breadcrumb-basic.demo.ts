import { Component } from '@angular/core';
import { BreadcrumbComponent, type BreadcrumbItem } from '@medra.dev/ui';

@Component({
  selector: 'app-breadcrumb-basic-demo',
  imports: [BreadcrumbComponent],
  templateUrl: './breadcrumb-basic.demo.html',
})
export class BreadcrumbBasicDemo {
  protected readonly items: BreadcrumbItem[] = [
    { label: 'Workspace', url: '/docs' },
    { label: 'Projects', url: '/docs/getting-started/introduction' },
    { label: 'Atlas' },
  ];
}
