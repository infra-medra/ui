import { Component } from '@angular/core';
import { BreadcrumbComponent, type BreadcrumbItem } from '@medra.dev/ui';

@Component({
  selector: 'app-breadcrumb-accessibility-demo',
  imports: [BreadcrumbComponent],
  templateUrl: './breadcrumb-accessibility.demo.html',
})
export class BreadcrumbAccessibilityDemo {
  protected readonly items: BreadcrumbItem[] = [
    { label: 'Workspace', url: '/docs' },
    { label: 'Projects', url: '/docs/getting-started/introduction' },
    { label: 'Atlas' },
  ];
}
