import { Component, signal } from '@angular/core';
import { PaginatorComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-paginator-icons-demo',
  imports: [PaginatorComponent],
  templateUrl: './paginator-icons.demo.html',
})
export class PaginatorIconsDemo {
  protected readonly first = signal(0);
}
