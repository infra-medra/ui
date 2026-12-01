import {
  Component,
  ElementRef,
  Injector,
  afterNextRender,
  computed,
  inject,
  signal,
} from '@angular/core';
import {
  BreadcrumbComponent,
  IconComponent,
  type BreadcrumbHomeItem,
  type BreadcrumbItem,
} from '@medra.dev/ui';

@Component({
  selector: 'app-breadcrumb-collapsed-demo',
  imports: [BreadcrumbComponent, IconComponent],
  templateUrl: './breadcrumb-collapsed.demo.html',
})
export class BreadcrumbCollapsedDemo {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly injector = inject(Injector);
  protected readonly moreLabel = 'Show hidden levels';
  private readonly levels: BreadcrumbItem[] = [
    { label: 'Organization', url: '/docs' },
    { label: 'Engineering', url: '/docs' },
    { label: 'Platform', url: '/docs' },
    { label: 'Services', url: '/docs' },
    { label: 'Billing API' },
  ];
  protected readonly expanded = signal(false);
  protected readonly items = computed<BreadcrumbItem[]>(() =>
    this.expanded()
      ? this.levels
      : [this.levels[0], { label: this.moreLabel, url: '#' }, ...this.levels.slice(-2)],
  );

  protected onSelect({
    item,
    event,
  }: {
    item: BreadcrumbItem | BreadcrumbHomeItem;
    event: MouseEvent;
  }): void {
    if (item.label === this.moreLabel) {
      event.preventDefault();
      this.expanded.set(true);
      // The ellipsis link is gone once the trail expands, so move focus to the first revealed level.
      afterNextRender(() => this.host.nativeElement.querySelectorAll('a')[1]?.focus(), {
        injector: this.injector,
      });
    }
  }
}
