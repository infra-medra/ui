import { Component, signal } from '@angular/core';
import { ButtonDirective, PaginatorComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-paginator-template-demo',
  imports: [ButtonDirective, PaginatorComponent],
  templateUrl: './paginator-template.demo.html',
})
export class PaginatorTemplateDemo {
  protected readonly first = signal(0);
}
