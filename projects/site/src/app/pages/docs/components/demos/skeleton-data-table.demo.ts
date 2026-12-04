import { Component } from '@angular/core';
import { SkeletonComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-skeleton-data-table-demo',
  imports: [SkeletonComponent],
  templateUrl: './skeleton-data-table.demo.html',
})
export class SkeletonDataTableDemo {
  protected readonly rows = [1, 2, 3, 4];
}
