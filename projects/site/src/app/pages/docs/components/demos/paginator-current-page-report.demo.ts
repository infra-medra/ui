import { Component, signal } from '@angular/core';
import { PaginatorComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-paginator-current-page-report-demo',
  imports: [PaginatorComponent],
  templateUrl: './paginator-current-page-report.demo.html',
})
export class PaginatorCurrentPageReportDemo {
  protected readonly first = signal(0);
}
