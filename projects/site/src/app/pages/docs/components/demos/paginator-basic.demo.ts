import { Component, signal } from '@angular/core';
import { PaginatorComponent, PaginatorPageEvent } from '@medra.dev/ui';

@Component({
  selector: 'app-paginator-basic-demo',
  imports: [PaginatorComponent],
  templateUrl: './paginator-basic.demo.html',
})
export class PaginatorBasicDemo {
  protected readonly first = signal(0);
  protected readonly state = signal<PaginatorPageEvent>({ first: 0, rows: 10, page: 0, pageCount: 12 });
}
