import { Component, signal, ChangeDetectionStrategy } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MED_MENU_LINK_STRATEGY, MenuLinkStrategy } from '@medra.dev/ui/menu';
import { BreadcrumbComponent } from './breadcrumb.component';
import { BreadcrumbHomeItem, BreadcrumbItem } from './breadcrumb.types';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [BreadcrumbComponent],
  template: `<med-breadcrumb [items]="items()" [home]="home()" />`,
})
class PlainHostComponent {
  readonly items = signal<BreadcrumbItem[]>([]);
  readonly home = signal<BreadcrumbHomeItem | null>(null);
}

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [BreadcrumbComponent],
  template: `
    <med-breadcrumb [items]="items()">
      <ng-template #separator><span class="slash">/</span></ng-template>
    </med-breadcrumb>
  `,
})
class SeparatorHostComponent {
  readonly items = signal<BreadcrumbItem[]>([
    { label: 'Projects', url: '/projects' },
    { label: 'Atlas', url: '/projects/atlas' },
    { label: 'Settings' },
  ]);
}

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [BreadcrumbComponent],
  template: `
    <med-breadcrumb [items]="items" [home]="home">
      <ng-template #item let-crumb let-current="current" let-home="home">
        <span class="ctx">{{ crumb.label ?? 'home' }}:{{ current }}:{{ home }}</span>
      </ng-template>
    </med-breadcrumb>
  `,
})
class ContextHostComponent {
  readonly items: BreadcrumbItem[] = [{ label: 'Projects', url: '/projects' }, { label: 'Atlas' }];
  readonly home: BreadcrumbHomeItem = { url: '/' };
}

/** Pretends the app is on `/projects/atlas`; `href` prefixes the base href `/app`. */
function stubStrategy(): MenuLinkStrategy & { navigate: jest.Mock } {
  return {
    href: (link) => `/app${String(link)}`,
    navigate: jest.fn(),
    isActive: (link, exact) => (exact ? link === '/projects/atlas' : '/projects/atlas'.startsWith(String(link))),
  };
}

describe('Breadcrumb parity', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [PlainHostComponent, SeparatorHostComponent, ContextHostComponent],
    });
  });

  function plain(items: BreadcrumbItem[], home: BreadcrumbHomeItem | null = null): ComponentFixture<PlainHostComponent> {
    const fixture = TestBed.createComponent(PlainHostComponent);
    fixture.componentInstance.items.set(items);
    fixture.componentInstance.home.set(home);
    fixture.detectChanges();
    return fixture;
  }

  function listItems(fixture: ComponentFixture<unknown>): HTMLElement[] {
    return Array.from((fixture.nativeElement as HTMLElement).querySelectorAll('li'));
  }

  // @scenario NAV-013.S1
  it('NAV-013.S1: the last visible item carries aria-current="page"', () => {
    const fixture = plain([
      { label: 'Projects', url: '/projects' },
      { label: 'Atlas', url: '/projects/atlas' },
      { label: 'Hidden', url: '/hidden', visible: false },
    ]);
    const items = listItems(fixture);
    expect(items).toHaveLength(2);
    const current = (fixture.nativeElement as HTMLElement).querySelectorAll('[aria-current="page"]');
    expect(current).toHaveLength(1);
    expect(current[0].textContent?.trim()).toBe('Atlas');
    expect(items[1].querySelector('a')).toBeNull();
  });

  // @scenario NAV-013.S2
  it('NAV-013.S2: custom separators are hidden from assistive technology', () => {
    const fixture = TestBed.createComponent(SeparatorHostComponent);
    fixture.detectChanges();
    const slashes = Array.from((fixture.nativeElement as HTMLElement).querySelectorAll('.slash'));
    expect(slashes).toHaveLength(2);
    for (const slash of slashes) {
      expect(slash.closest('[aria-hidden="true"]')).not.toBeNull();
    }
  });

  // @scenario NAV-013.S3
  it('NAV-013.S3: an item class is merged onto its link or text', () => {
    const fixture = plain([
      { label: 'Projects', url: '/projects', class: 'font-semibold' },
      { label: 'Atlas', class: 'italic' },
    ]);
    const [first, last] = listItems(fixture);
    expect(first.querySelector('a')!.classList).toContain('font-semibold');
    expect(last.querySelector('[aria-current="page"]')!.classList).toContain('italic');
  });

  // @scenario NAV-013.S4
  it('NAV-013.S4: links have a focus-visible ring', () => {
    const fixture = plain([{ label: 'Projects', url: '/projects' }, { label: 'Atlas' }]);
    const link = (fixture.nativeElement as HTMLElement).querySelector('a')!;
    const ringClasses = Array.from(link.classList).filter((c) => c.startsWith('focus-visible:ring'));
    expect(ringClasses.length).toBeGreaterThan(0);
  });

  // @scenario NAV-014.S1
  it('NAV-014.S1: home with no items shows only the home link and no separator', () => {
    const fixture = plain([], { url: '/' });
    const items = listItems(fixture);
    expect(items).toHaveLength(1);
    expect(items[0].querySelector('a')?.getAttribute('href')).toBe('/');
    expect((fixture.nativeElement as HTMLElement).querySelector('[aria-hidden="true"] med-icon[name="fa-solid fa-chevron-right"]')).toBeNull();
    expect((fixture.nativeElement as HTMLElement).querySelector('med-icon[name="fa-solid fa-chevron-right"]')).toBeNull();
  });

  // @scenario NAV-014.S2
  it('NAV-014.S2: the item template receives current and home', () => {
    const fixture = TestBed.createComponent(ContextHostComponent);
    fixture.detectChanges();
    const texts = Array.from((fixture.nativeElement as HTMLElement).querySelectorAll('.ctx')).map((el) => el.textContent?.trim());
    expect(texts).toEqual(['home:false:true', 'Projects:false:false', 'Atlas:true:false']);
  });

  it('merges a disabled item class onto its text', () => {
    const fixture = plain([{ label: 'Archive', url: '/archive', disabled: true, class: 'line-through' }, { label: 'Atlas' }]);
    expect(listItems(fixture)[0].querySelector('[aria-disabled="true"]')!.classList).toContain('line-through');
  });

  it('merges the home item class onto its link', () => {
    const fixture = plain([{ label: 'Atlas' }], { url: '/', class: 'text-brand-600' });
    expect(listItems(fixture)[0].querySelector('a')!.classList).toContain('text-brand-600');
  });

  it('wraps the default chevron separator in an aria-hidden element', () => {
    const fixture = plain([{ label: 'Projects', url: '/projects' }, { label: 'Atlas' }]);
    const chevron = (fixture.nativeElement as HTMLElement).querySelector('med-icon[name="fa-solid fa-chevron-right"]')!;
    expect(chevron.parentElement?.getAttribute('aria-hidden')).toBe('true');
  });

  describe('routerLink', () => {
    // @scenario NAV-013.S5
    it('NAV-013.S5: a routerLink item navigates through the strategy and is never current', () => {
      const strategy = stubStrategy();
      TestBed.configureTestingModule({ providers: [{ provide: MED_MENU_LINK_STRATEGY, useValue: strategy }] });
      const fixture = plain([
        { label: 'Projects', routerLink: '/projects', url: '/old' },
        { label: 'Atlas' },
      ]);
      const selected: unknown[] = [];
      const breadcrumb = fixture.debugElement.children[0].componentInstance as BreadcrumbComponent;
      breadcrumb.itemSelect.subscribe((payload) => selected.push(payload));

      const link = (fixture.nativeElement as HTMLElement).querySelector('a')!;
      expect(link.getAttribute('href')).toBe('/app/projects');
      const click = new MouseEvent('click', { bubbles: true, cancelable: true, button: 0 });
      link.dispatchEvent(click);
      fixture.detectChanges();

      expect(strategy.navigate).toHaveBeenCalledWith('/projects');
      expect(click.defaultPrevented).toBe(true);
      expect(selected).toHaveLength(1);
      expect(link.hasAttribute('aria-current')).toBe(false);
    });

    it('throws the router integration error without a link strategy', () => {
      expect(() => plain([{ label: 'Projects', routerLink: '/projects' }, { label: 'Atlas' }])).toThrow(/provideMedraMenuRouterLinks/);
    });

    it('never marks a routerLink item current, even on its own route', () => {
      TestBed.configureTestingModule({ providers: [{ provide: MED_MENU_LINK_STRATEGY, useValue: stubStrategy() }] });
      const fixture = plain([
        { label: 'Atlas', routerLink: '/projects/atlas' },
        { label: 'Settings' },
      ]);
      const link = (fixture.nativeElement as HTMLElement).querySelector('a')!;
      expect(link.hasAttribute('aria-current')).toBe(false);
      expect(link.classList).not.toContain('text-brand-600');
      expect((fixture.nativeElement as HTMLElement).querySelectorAll('[aria-current="page"]')).toHaveLength(1);
    });
  });
});
