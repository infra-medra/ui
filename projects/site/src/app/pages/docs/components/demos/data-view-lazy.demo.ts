import { Component, DestroyRef, inject, signal } from '@angular/core';
import { DataViewComponent, DataViewLazyLoadEvent } from '@medra.dev/ui';

interface Recipe {
  readonly title: string;
  readonly minutes: number;
}

@Component({
  selector: 'app-data-view-lazy-demo',
  imports: [DataViewComponent],
  templateUrl: './data-view-lazy.demo.html',
})
export class DataViewLazyDemo {
  private readonly destroyRef = inject(DestroyRef);
  private timer: ReturnType<typeof setTimeout> | null = null;

  /** Stands in for a server: 23 recipes that are filtered, sorted and sliced per request. */
  private readonly serverRecipes: Recipe[] = Array.from({ length: 23 }, (_, i) => ({
    title: `Recipe ${i + 1}`,
    minutes: 15 + (i % 6) * 5,
  }));

  protected readonly recipes = signal<Recipe[]>([]);
  protected readonly total = signal(0);
  protected readonly loading = signal(false);
  protected readonly lastRequest = signal<DataViewLazyLoadEvent | null>(null);

  constructor() {
    this.destroyRef.onDestroy(() => this.timer && clearTimeout(this.timer));
  }

  protected onLazyLoad(request: DataViewLazyLoadEvent): void {
    this.lastRequest.set(request);
    this.loading.set(true);
    if (this.timer) {
      clearTimeout(this.timer);
    }
    this.timer = setTimeout(() => {
      const query = request.filter.toLowerCase();
      const matches = this.serverRecipes.filter((recipe) => recipe.title.toLowerCase().includes(query));
      this.total.set(matches.length);
      this.recipes.set(matches.slice(request.first, request.first + request.rows));
      this.loading.set(false);
    }, 400);
  }
}
