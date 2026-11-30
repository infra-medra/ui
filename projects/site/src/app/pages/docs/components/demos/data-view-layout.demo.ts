import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DataViewComponent, DataViewLayout, SelectButtonComponent } from '@medra.dev/ui';
import { FEATURED_RECIPES } from './data-view-recipes';

@Component({
  selector: 'app-data-view-layout-demo',
  imports: [DataViewComponent, SelectButtonComponent, FormsModule],
  templateUrl: './data-view-layout.demo.html',
})
export class DataViewLayoutDemo {
  protected readonly recipes = FEATURED_RECIPES;
  protected readonly layout = signal<DataViewLayout>('list');
  protected readonly layoutOptions = [
    { label: 'List view', value: 'list' },
    { label: 'Grid view', value: 'grid' },
  ];
}
