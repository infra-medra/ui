import { Component } from '@angular/core';
import { DataViewComponent } from '@medra.dev/ui';
import { DEMO_RECIPES } from './data-view-recipes';

@Component({
  selector: 'app-data-view-accessibility-demo',
  imports: [DataViewComponent],
  templateUrl: './data-view-accessibility.demo.html',
})
export class DataViewAccessibilityDemo {
  protected readonly recipes = DEMO_RECIPES;
}
