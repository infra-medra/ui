import { Component } from '@angular/core';
import { DataViewComponent } from '@medra.dev/ui';
import { DEMO_RECIPES } from './data-view-recipes';

@Component({
  selector: 'app-data-view-pagination-demo',
  imports: [DataViewComponent],
  templateUrl: './data-view-pagination.demo.html',
})
export class DataViewPaginationDemo {
  protected readonly recipes = DEMO_RECIPES;
  protected readonly pageSizes = [4, 8, { showAll: 'All' }];
}
