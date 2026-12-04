import { Component, signal } from '@angular/core';
import { PaginatorComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-paginator-accessibility-demo',
  imports: [PaginatorComponent],
  templateUrl: './paginator-accessibility.demo.html',
})
export class PaginatorAccessibilityDemo {
  protected readonly first = signal(0);
}
