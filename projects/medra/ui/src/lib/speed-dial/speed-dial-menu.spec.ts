import { Component, signal, ChangeDetectionStrategy } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MenuItem } from '../menu/menu.types';
import { SpeedDialComponent } from './speed-dial.component';

const ITEMS: MenuItem[] = [
  { label: 'Edit', icon: 'pencil' },
  { label: 'Share', icon: 'share' },
];

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [SpeedDialComponent],
  template: `
    <med-speed-dial
      [items]="items"
      [disabled]="disabled()"
      [ariaLabelledBy]="labelledBy()"
      [hideOnClickOutside]="hideOnClickOutside()"
      buttonClass="fab-main"
    />
    <button type="button" class="outside">Outside</button>
  `,
})
class HostComponent {
  readonly items = ITEMS;
  readonly disabled = signal(false);
  readonly labelledBy = signal<string | undefined>(undefined);
  readonly hideOnClickOutside = signal(true);
}

/** Leaves `ariaLabelledBy` and `hideOnClickOutside` unbound, so their defaults apply. */
@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [SpeedDialComponent],
  template: `
    <med-speed-dial [items]="items" buttonClass="fab-main" />
    <button type="button" class="outside">Outside</button>
  `,
})
class DefaultsHostComponent {
  readonly items = ITEMS;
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

function outside(fixture: ComponentFixture<unknown>): HTMLButtonElement {
  return root(fixture).querySelector<HTMLButtonElement>('button.outside')!;
}

function pointerDown(element: HTMLElement): void {
  element.dispatchEvent(new Event('pointerdown', { bubbles: true, cancelable: true }));
}

describe('SpeedDial menu semantics and outside click', () => {
  beforeEach(() => {
    HTMLElement.prototype.animate = jest
      .fn()
      .mockReturnValue({ finished: Promise.resolve() }) as unknown as HTMLElement['animate'];
  });

  afterEach(() => {
    delete (HTMLElement.prototype as { animate?: unknown }).animate;
  });

  function create(configure?: (host: HostComponent) => void): ComponentFixture<HostComponent> {
    const fixture = TestBed.createComponent(HostComponent);
    configure?.(fixture.componentInstance);
    fixture.detectChanges();
    return fixture;
  }

  function createDefaults(): ComponentFixture<DefaultsHostComponent> {
    const fixture = TestBed.createComponent(DefaultsHostComponent);
    fixture.detectChanges();
    return fixture;
  }

  function open(fixture: ComponentFixture<unknown>): void {
    mainButton(fixture).click();
    fixture.detectChanges();
  }

  // @scenario BTN-009.S1
  it('BTN-009.S1: clicking the main button opens the dial and focuses the first enabled item', () => {
    const fixture = create();
    open(fixture);
    expect(mainButton(fixture).getAttribute('aria-expanded')).toBe('true');
    expect(document.activeElement).toBe(items(fixture)[0]);
  });

  // @scenario BTN-009.S2
  it('BTN-009.S2: a disabled dial stays closed', () => {
    const fixture = create((host) => host.disabled.set(true));
    open(fixture);
    expect(mainButton(fixture).getAttribute('aria-expanded')).toBe('false');
  });

  // @scenario BTN-009.S3
  it('BTN-009.S3: the main button opens a menu of menuitems labelled by the main button', () => {
    const defaults = createDefaults();
    const button = mainButton(defaults);
    expect(button.getAttribute('aria-haspopup')).toBe('menu');
    expect(button.getAttribute('aria-label')).toBe('Toggle actions');
    expect(button.classList).toContain('fab-main');
    expect(button.id).toBeTruthy();

    const controls = button.getAttribute('aria-controls');
    expect(controls).toBeTruthy();
    const menu = document.getElementById(controls!)!;
    expect(menu).not.toBeNull();
    expect(menu.getAttribute('role')).toBe('menu');
    expect(menu.getAttribute('aria-labelledby')).toBe(button.id);

    expect(items(defaults)).toHaveLength(2);
    expect(
      Array.from(menu.children).every((child) => child.getAttribute('role') === 'menuitem'),
    ).toBe(true);

    const fixture = create();
    fixture.componentInstance.labelledBy.set('external-label');
    fixture.detectChanges();
    expect(mainButton(fixture).getAttribute('aria-labelledby')).toBe('external-label');
    expect(mainButton(fixture).hasAttribute('aria-label')).toBe(false);
  });

  // @scenario BTN-009.S4
  it('BTN-009.S4: a press outside closes the dial without focusing the main button, unless hideOnClickOutside is false', () => {
    const defaults = createDefaults();
    open(defaults);
    expect(mainButton(defaults).getAttribute('aria-expanded')).toBe('true');

    outside(defaults).focus();
    pointerDown(outside(defaults));
    defaults.detectChanges();
    expect(mainButton(defaults).getAttribute('aria-expanded')).toBe('false');
    expect(document.activeElement).not.toBe(mainButton(defaults));
    expect(document.activeElement).toBe(outside(defaults));
    defaults.destroy();

    const fixture = create();
    fixture.componentInstance.hideOnClickOutside.set(false);
    fixture.detectChanges();
    open(fixture);
    pointerDown(outside(fixture));
    fixture.detectChanges();
    expect(mainButton(fixture).getAttribute('aria-expanded')).toBe('true');
  });

  it('a press inside the dial does not close it', () => {
    const fixture = create();
    open(fixture);
    pointerDown(items(fixture)[1]);
    fixture.detectChanges();
    expect(mainButton(fixture).getAttribute('aria-expanded')).toBe('true');
  });

  it('Escape still returns focus to the main button after an earlier outside close', () => {
    const fixture = create();
    open(fixture);
    pointerDown(outside(fixture));
    fixture.detectChanges();

    open(fixture);
    items(fixture)[0].dispatchEvent(
      new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }),
    );
    fixture.detectChanges();
    expect(mainButton(fixture).getAttribute('aria-expanded')).toBe('false');
    expect(document.activeElement).toBe(mainButton(fixture));
  });
});
