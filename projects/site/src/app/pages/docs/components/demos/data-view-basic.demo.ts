import { Component } from '@angular/core';
import { DataViewComponent } from '@medra.dev/ui';
import { FEATURED_RECIPES } from './data-view-recipes';

@Component({
  selector: 'app-data-view-basic-demo',
  imports: [DataViewComponent],
  templateUrl: './data-view-basic.demo.html',
})
export class DataViewBasicDemo {
  protected readonly recipes = FEATURED_RECIPES;
}
