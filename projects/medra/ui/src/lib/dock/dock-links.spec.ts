import { OverlayModule } from '@angular/cdk/overlay';
import { Component, signal, ChangeDetectionStrategy } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { MED_MENU_LINK_STRATEGY, MenuLinkStrategy } from '../menu/menu-link';
import { MenuItem } from '../menu/menu.types';
import { TooltipDirective, type TooltipPosition } from '../tooltip/tooltip.directive';
import { DockComponent, DockPosition } from './dock.component';

const reportsCommand = jest.fn();

const LINK_ITEMS: MenuItem[] = [
  { label: 'Finder', icon: 'folder', command: jest.fn() },
  { label: 'Help', icon: 'question-mark-circle', url: 'https://example.com/help', target: '_blank' },
  { label: 'Docs', icon: 'document-text', url: 'https://example.com/docs' },
  { label: 'Reports', icon: 'chart-bar', routerLink: '/reports', command: reportsCommand },
  { label: 'Archive', icon: 'archive-box', url: 'https://example.com/archive', disabled: true },
  { label: 'Hidden', icon: 'eye-slash', visible: false },
];

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [DockComponent],
  template: `<med-dock [items]="items" />`,
})
class LinksHostComponent {
  readonly items = LINK_ITEMS;
}

/** Binds `position` but not `tooltipPosition`, which the side scenario reads as its default. */
@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [DockComponent],
  template: `<med-dock [items]="items" [position]="position()" />`,
})
class SideDefaultsHostComponent {
  readonly items: MenuItem[] = [{ label: 'Mail', icon: 'envelope' }];
  readonly position = signal<DockPosition>('bottom');
}

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [DockComponent],
  template: `<med-dock [items]="items" [tooltipPosition]="tooltipPosition()" />`,
})
class SideHostComponent {
  readonly items: MenuItem[] = [{ label: 'Mail', icon: 'envelope' }];
  readonly tooltipPosition = signal<TooltipPosition | null>('left');
}

function stubStrategy(): MenuLinkStrategy & { navigate: jest.Mock } {
  return { href: (link) => `/app${String(link)}`, navigate: jest.fn(), isActive: () => false };
}

function dock(fixture: ComponentFixture<unknown>): HTMLElement {
  return (fixture.nativeElement as HTMLElement).querySelector<HTMLElement>('med-dock')!;
}

function items(fixture: ComponentFixture<unknown>): HTMLElement[] {
  return Array.from(dock(fixture).querySelectorAll<HTMLElement>(':scope > button, :scope > a'));
}

function item(fixture: ComponentFixture<unknown>, label: string): HTMLElement {
  return items(fixture).find((element) => element.getAttribute('aria-label') === label)!;
}

function tooltip(): HTMLElement | null {
  return document.querySelector('[role="tooltip"]');
}

/** Focuses the dock's first item and returns the shown tooltip's text and the side its directive uses. */
function focusFirst(fixture: ComponentFixture<unknown>): { text: string | undefined; side: TooltipPosition } {
  items(fixture)[0].dispatchEvent(new FocusEvent('focus'));
  jest.advanceTimersByTime(0);
  fixture.detectChanges();
  TestBed.tick();
  const directive = fixture.debugElement.queryAll(By.directive(TooltipDirective))[0].injector.get(TooltipDirective);
  return { text: tooltip()?.textContent?.trim(), side: directive.tooltipPosition() };
}

describe('Dock link items and tooltips', () => {
  let strategy: ReturnType<typeof stubStrategy>;

  beforeEach(() => {
    strategy = stubStrategy();
    reportsCommand.mockReset();
    TestBed.configureTestingModule({
      imports: [OverlayModule],
      providers: [{ provide: MED_MENU_LINK_STRATEGY, useValue: strategy }],
    });
  });

  afterEach(() => {
    document.querySelectorAll('.cdk-overlay-container').forEach((container) => (container.innerHTML = ''));
  });

  it('NAV-038.S1: url and routerLink items are links, a disabled link is a disabled button, hidden items are dropped', () => {
    const fixture = TestBed.createComponent(LinksHostComponent);
    fixture.detectChanges();

    expect(items(fixture).map((element) => element.getAttribute('aria-label'))).toEqual([
      'Finder',
      'Help',
      'Docs',
      'Reports',
      'Archive',
    ]);

    const help = item(fixture, 'Help');
    expect(help.tagName).toBe('A');
    expect(help.getAttribute('href')).toBe('https://example.com/help');
    expect(help.getAttribute('target')).toBe('_blank');

    const docs = item(fixture, 'Docs');
    expect(docs.tagName).toBe('A');
    expect(docs.getAttribute('href')).toBe('https://example.com/docs');
    expect(docs.hasAttribute('target')).toBe(false);

    const reports = item(fixture, 'Reports');
    expect(reports.tagName).toBe('A');
    expect(reports.getAttribute('href')).toBe('/app/reports');

    const archive = item(fixture, 'Archive') as HTMLButtonElement;
    expect(archive.tagName).toBe('BUTTON');
    expect(archive.disabled).toBe(true);

    const first = items(fixture)[0];
    first.focus();
    first.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
    fixture.detectChanges();
    expect(document.activeElement).toBe(help);
    expect(help.tabIndex).toBe(0);
    expect(first.tabIndex).toBe(-1);

    reports.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, button: 0 }));
    fixture.detectChanges();
    expect(strategy.navigate).toHaveBeenCalledWith('/reports');
    expect(reportsCommand).toHaveBeenCalledTimes(1);
  });

  it('NAV-038.S2: tooltips open away from the dock edge by default, and tooltipPosition overrides the side', () => {
    jest.useFakeTimers();
    try {
      const expected: Record<DockPosition, TooltipPosition> = {
        bottom: 'top',
        top: 'bottom',
        left: 'right',
        right: 'left',
      };
      for (const position of Object.keys(expected) as DockPosition[]) {
        const fixture = TestBed.createComponent(SideDefaultsHostComponent);
        fixture.componentInstance.position.set(position);
        fixture.detectChanges();
        expect(focusFirst(fixture)).toEqual({ text: 'Mail', side: expected[position] });
        fixture.destroy();
      }

      const overridden = TestBed.createComponent(SideHostComponent);
      overridden.detectChanges();
      expect(focusFirst(overridden)).toEqual({ text: 'Mail', side: 'left' });
    } finally {
      jest.useRealTimers();
    }
  });
});
