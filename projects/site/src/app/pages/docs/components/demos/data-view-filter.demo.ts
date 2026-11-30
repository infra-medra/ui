import { Component } from '@angular/core';
import { DataViewComponent } from '@medra.dev/ui';
import { FEATURED_RECIPES } from './data-view-recipes';

@Component({
  selector: 'app-data-view-filter-demo',
  imports: [DataViewComponent],
  templateUrl: './data-view-filter.demo.html',
})
export class DataViewFilterDemo {
  protected readonly recipes = FEATURED_RECIPES;
}
