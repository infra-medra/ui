import { Component, DestroyRef, computed, inject, signal } from '@angular/core';
import { DataViewComponent, IconComponent, SkeletonComponent } from '@medra.dev/ui';
import { DemoRecipe, FEATURED_RECIPES } from './data-view-recipes';

@Component({
  selector: 'app-data-view-loading-demo',
  imports: [DataViewComponent, SkeletonComponent, IconComponent],
  templateUrl: './data-view-loading.demo.html',
})
export class DataViewLoadingDemo {
  private readonly destroyRef = inject(DestroyRef);
  private timer: ReturnType<typeof setTimeout> | null = null;

  protected readonly loading = signal(false);
  /** While loading, three placeholder entries keep the layout in place for the skeletons. */
  protected readonly recipes = computed<readonly (DemoRecipe | null)[]>(() => (this.loading() ? [null, null, null] : FEATURED_RECIPES.slice(0, 3)));

  constructor() {
    this.destroyRef.onDestroy(() => this.timer && clearTimeout(this.timer));
  }

  protected reload(): void {
    this.loading.set(true);
    if (this.timer) {
      clearTimeout(this.timer);
    }
    this.timer = setTimeout(() => this.loading.set(false), 1500);
  }
}
