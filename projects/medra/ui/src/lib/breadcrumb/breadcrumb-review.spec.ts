import { Component, Directive, inject, ChangeDetectionStrategy } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { MED_MENU_LINK_STRATEGY, MenuLinkStrategy } from '@medra.dev/ui/menu';
import { BreadcrumbComponent } from './breadcrumb.component';
import { BreadcrumbItem } from './breadcrumb.types';

const APP_STRATEGY: MenuLinkStrategy = {
  href: (link) => String(link),
  navigate: () => undefined,
  isActive: () => true,
};

/** Reads the link strategy visible where the consumer's `#item` template is declared. */
@Directive({ selector: '[probeStrategy]', standalone: true })
class ProbeStrategyDirective {
  readonly strategy = inject(MED_MENU_LINK_STRATEGY, { optional: true });
}

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [BreadcrumbComponent, ProbeStrategyDirective],
  template: `
    <med-breadcrumb [items]="items">
      <ng-template #item let-crumb><span probeStrategy>{{ crumb.label }}</span></ng-template>
    </med-breadcrumb>
  `,
})
class ProbeHostComponent {
  readonly items: BreadcrumbItem[] = [{ label: 'Projects', routerLink: '/projects' }, { label: 'Atlas' }];
}

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [BreadcrumbComponent],
  template: `<med-breadcrumb [items]="items" />`,
})
class PlainHostComponent {
  readonly items: BreadcrumbItem[] = [{ label: 'Projects', url: '/projects' }, { label: 'Atlas' }];
}

describe('Breadcrumb review fixes', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [ProbeHostComponent, PlainHostComponent],
      providers: [{ provide: MED_MENU_LINK_STRATEGY, useValue: APP_STRATEGY }],
    });
  });

  it("gives the consumer's item template the app's link strategy, not the breadcrumb's wrapper", () => {
    const fixture = TestBed.createComponent(ProbeHostComponent);
    fixture.detectChanges();
    const probes = fixture.debugElement.queryAll(By.directive(ProbeStrategyDirective));
    expect(probes).toHaveLength(2);
    for (const probe of probes) {
      expect(probe.injector.get(ProbeStrategyDirective).strategy).toBe(APP_STRATEGY);
    }
  });

  it('keeps the focus ring width class after merging classes', () => {
    const fixture = TestBed.createComponent(PlainHostComponent);
    fixture.detectChanges();
    const link = (fixture.nativeElement as HTMLElement).querySelector('a')!;
    expect(link.classList).toContain('focus-visible:ring-(length:--focus-ring-width)');
    expect(link.classList).toContain('focus-visible:ring-brand-500');
  });
});
