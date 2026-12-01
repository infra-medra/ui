import { Component } from '@angular/core';
import { SkeletonComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-skeleton-list-demo',
  imports: [SkeletonComponent],
  templateUrl: './skeleton-list.demo.html',
})
export class SkeletonListDemo {
  protected readonly rows = [1, 2, 3, 4];
}
