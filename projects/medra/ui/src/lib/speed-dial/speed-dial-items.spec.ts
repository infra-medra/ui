import { OverlayModule } from '@angular/cdk/overlay';
import { Component, signal, ChangeDetectionStrategy } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MED_MENU_LINK_STRATEGY, MenuLinkStrategy } from '../menu/menu-link';
import { MenuItem } from '../menu/menu.types';
import type { TooltipPosition } from '../tooltip/tooltip.directive';
import { SpeedDialComponent } from './speed-dial.component';

const editSpy = jest.fn();

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [SpeedDialComponent],
  template: `<med-speed-dial
    [items]="items()"
    [tooltipPosition]="tooltipPosition()"
    (itemSelect)="picked.push($event)"
  />`,
})
class HostComponent {
  readonly items = signal<MenuItem[]>([
    { label: 'Edit', icon: 'pencil', command: editSpy },
    { label: 'Delete', icon: 'trash', disabled: true },
  ]);
  readonly tooltipPosition = signal<TooltipPosition | null>(null);
  readonly picked: MenuItem[] = [];
}

const LINK_ITEMS: MenuItem[] = [
  { label: 'Edit', icon: 'pencil' },
  {
    label: 'Help',
    icon: 'question-mark-circle',
    url: 'https://example.com/help',
    target: '_blank',
  },
  { label: 'Reports', icon: 'chart-bar', routerLink: '/reports' },
  { label: 'Hidden', icon: 'eye-slash', visible: false },
];

function stubStrategy(): MenuLinkStrategy & { navigate: jest.Mock } {
  return { href: (link) => `/app${String(link)}`, navigate: jest.fn(), isActive: () => false };
}

function root(fixture: ComponentFixture<unknown>): HTMLElement {
  return fixture.nativeElement as HTMLElement;
}

function mainButton(fixture: ComponentFixture<unknown>): HTMLButtonElement {
  return root(fixture).querySelector<HTMLButtonElement>('med-speed-dial button')!;
}

function items(fixture: ComponentFixture<unknown>): HTMLElement[] {
  return Array.from(
    root(fixture).querySelectorAll<HTMLElement>('med-speed-dial [role="menuitem"]'),
  );
}

function tooltip(): HTMLElement | null {
  return document.querySelector('[role="tooltip"]');
}

describe('SpeedDial items', () => {
  let strategy: MenuLinkStrategy & { navigate: jest.Mock };

  beforeEach(() => {
    editSpy.mockClear();
    strategy = stubStrategy();
    TestBed.configureTestingModule({
      imports: [OverlayModule],
      providers: [{ provide: MED_MENU_LINK_STRATEGY, useValue: strategy }],
    });
    HTMLElement.prototype.animate = jest
      .fn()
      .mockReturnValue({ finished: Promise.resolve() }) as unknown as HTMLElement['animate'];
  });

  afterEach(() => {
    delete (HTMLElement.prototype as { animate?: unknown }).animate;
    document.querySelectorAll('.cdk-overlay-container').forEach((el) => el.remove());
  });

  function create(configure?: (host: HostComponent) => void): ComponentFixture<HostComponent> {
    const fixture = TestBed.createComponent(HostComponent);
    configure?.(fixture.componentInstance);
    fixture.detectChanges();
    mainButton(fixture).click();
    fixture.detectChanges();
    return fixture;
  }

  // @scenario BTN-010.S1
  it('BTN-010.S1: clicking an item runs its command, closes the dial and returns focus to the main button', () => {
    const fixture = create();
    items(fixture)[0].click();
    fixture.detectChanges();
    expect(editSpy).toHaveBeenCalledTimes(1);
    expect(fixture.componentInstance.picked.map((item) => item.label)).toEqual(['Edit']);
    expect(mainButton(fixture).getAttribute('aria-expanded')).toBe('false');
    expect(document.activeElement).toBe(mainButton(fixture));
  });

  // @scenario BTN-010.S2
  it('BTN-010.S2: a disabled item is a disabled button that never activates', () => {
    const fixture = create();
    const disabled = items(fixture)[1] as HTMLButtonElement;
    expect(disabled.tagName).toBe('BUTTON');
    expect(disabled.disabled).toBe(true);
    disabled.click();
    fixture.detectChanges();
    expect(fixture.componentInstance.picked).toEqual([]);
    expect(mainButton(fixture).getAttribute('aria-expanded')).toBe('true');
  });

  // @scenario BTN-010.S3
  it('BTN-010.S3: url and routerLink items are menuitem links in the arrow order, and hidden items are not rendered', () => {
    const fixture = create((host) => host.items.set(LINK_ITEMS));
    const rendered = items(fixture);
    expect(rendered.map((item) => item.getAttribute('aria-label'))).toEqual([
      'Edit',
      'Help',
      'Reports',
    ]);

    const [edit, help, reports] = rendered;
    expect(edit.tagName).toBe('BUTTON');
    expect(help.tagName).toBe('A');
    expect(help.getAttribute('href')).toBe('https://example.com/help');
    expect(help.getAttribute('target')).toBe('_blank');
    expect(reports.tagName).toBe('A');
    expect(reports.getAttribute('href')).toBe('/app/reports');

    expect(document.activeElement).toBe(edit);
    edit.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true, cancelable: true }),
    );
    fixture.detectChanges();
    expect(document.activeElement).toBe(help);

    const click = new MouseEvent('click', { bubbles: true, cancelable: true, button: 0 });
    reports.dispatchEvent(click);
    fixture.detectChanges();
    expect(click.defaultPrevented).toBe(true);
    expect(strategy.navigate).toHaveBeenCalledWith('/reports');
    expect(fixture.componentInstance.picked.map((item) => item.label)).toEqual(['Reports']);
    expect(mainButton(fixture).getAttribute('aria-expanded')).toBe('false');
  });

  // @scenario BTN-010.S4
  it('BTN-010.S4: with tooltipPosition an item shows its label in a tooltip on focus; without it, none', () => {
    jest.useFakeTimers();
    try {
      const plain = create();
      items(plain)[0].dispatchEvent(new FocusEvent('focus'));
      jest.advanceTimersByTime(0);
      plain.detectChanges();
      TestBed.tick();
      expect(tooltip()).toBeNull();
      plain.destroy();

      const withTooltip = create((host) => host.tooltipPosition.set('left'));
      items(withTooltip)[0].dispatchEvent(new FocusEvent('focus'));
      jest.advanceTimersByTime(0);
      withTooltip.detectChanges();
      TestBed.tick();
      expect(tooltip()?.textContent?.trim()).toBe('Edit');
    } finally {
      jest.useRealTimers();
    }
  });
});
