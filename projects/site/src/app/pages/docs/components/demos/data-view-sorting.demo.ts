import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DataViewComponent, DataViewSortOrder, SelectButtonComponent } from '@medra.dev/ui';
import { FEATURED_RECIPES } from './data-view-recipes';

type SortChoice = 'title' | 'quickest' | 'longest';

@Component({
  selector: 'app-data-view-sorting-demo',
  imports: [DataViewComponent, SelectButtonComponent, FormsModule],
  templateUrl: './data-view-sorting.demo.html',
})
export class DataViewSortingDemo {
  protected readonly recipes = FEATURED_RECIPES;
  protected readonly sortOptions = [
    { label: 'A to Z', value: 'title' },
    { label: 'Quickest first', value: 'quickest' },
    { label: 'Longest first', value: 'longest' },
  ];
  protected readonly choice = signal<SortChoice>('title');
  protected readonly sortField = computed(() => (this.choice() === 'title' ? 'title' : 'minutes'));
  protected readonly sortOrder = computed<DataViewSortOrder>(() => (this.choice() === 'longest' ? -1 : 1));
}
