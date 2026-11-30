import { Component, signal } from '@angular/core';
import { DataViewComponent } from '@medra.dev/ui';
import { DemoRecipe, FEATURED_RECIPES } from './data-view-recipes';

@Component({
  selector: 'app-data-view-templates-demo',
  imports: [DataViewComponent],
  templateUrl: './data-view-templates.demo.html',
})
export class DataViewTemplatesDemo {
  protected readonly recipes = signal<readonly DemoRecipe[]>(FEATURED_RECIPES);

  protected toggle(): void {
    this.recipes.set(this.recipes().length ? [] : FEATURED_RECIPES);
  }
}
