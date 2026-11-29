import { Component, signal } from '@angular/core';
import { PaginatorComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-paginator-page-links-demo',
  imports: [PaginatorComponent],
  templateUrl: './paginator-page-links.demo.html',
})
export class PaginatorPageLinksDemo {
  protected readonly first = signal(0);
  protected readonly compactFirst = signal(0);
}
