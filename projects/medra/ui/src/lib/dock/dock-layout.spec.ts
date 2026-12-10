import { Component, signal, ChangeDetectionStrategy } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MenuItem } from '../menu/menu.types';
import { DockComponent, DockPosition } from './dock.component';

const ITEMS: MenuItem[] = [
  { label: 'Finder', icon: 'folder' },
  { label: 'Mail', icon: 'envelope' },
  { label: 'Trash', icon: 'trash' },
];

/** Binds none of the inputs the scenarios read as defaults. */
@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [DockComponent],
  template: `<med-dock [items]="items" ariaLabel="Apps" />`,
})
class DefaultsHostComponent {
  readonly items = ITEMS;
}

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [DockComponent],
  template: `
    <button type="button" id="outside">Outside</button>
    <h2 id="dock-title">Launchers</h2>
    <med-dock
      [items]="items"
      [position]="position()"
      ariaLabel="Apps"
      [ariaLabelledBy]="ariaLabelledBy()"
      (dockFocus)="events.push('focus:' + $event.type)"
      (dockBlur)="events.push('blur:' + $event.type)"
    />
  `,
})
class HostComponent {
  readonly items = ITEMS;
  readonly position = signal<DockPosition>('bottom');
  readonly ariaLabelledBy = signal<string | null>(null);
  readonly events: string[] = [];
}

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [DockComponent],
  template: `
    <med-dock [items]="items">
      <ng-template #item let-menuItem let-index="index">
        <span class="custom-item">{{ menuItem.label }}-{{ index }}</span>
      </ng-template>
    </med-dock>
  `,
})
class TemplateHostComponent {
  readonly items = ITEMS;
}

function dock(fixture: ComponentFixture<unknown>): HTMLElement {
  return (fixture.nativeElement as HTMLElement).querySelector<HTMLElement>('med-dock')!;
}

function items(fixture: ComponentFixture<unknown>): HTMLElement[] {
  return Array.from(dock(fixture).querySelectorAll<HTMLElement>(':scope > button, :scope > a'));
}

function render<T>(type: new (...args: never[]) => T, configure?: (host: T) => void): ComponentFixture<T> {
  const fixture = TestBed.createComponent(type);
  configure?.(fixture.componentInstance);
  fixture.detectChanges();
  return fixture;
}

describe('Dock layout, name, focus events and template', () => {
  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('NAV-020.S1: keyboard focus magnifies an item as hover does, and blur resets it', () => {
    const fixture = render(DefaultsHostComponent);
    expect(items(fixture).every((item) => item.style.transform === 'scale(1)')).toBe(true);

    items(fixture)[1].dispatchEvent(new Event('focus'));
    fixture.detectChanges();
    const focused = items(fixture).map((item) => item.style.transform);

    items(fixture)[1].dispatchEvent(new Event('blur'));
    fixture.detectChanges();
    items(fixture)[1].dispatchEvent(new Event('pointerenter'));
    fixture.detectChanges();
    const hovered = items(fixture).map((item) => item.style.transform);

    expect(focused[1]).toBe('scale(1.5)');
    expect(focused[0]).toBe('scale(1.25)');
    expect(focused).toEqual(hovered);

    dock(fixture).dispatchEvent(new Event('pointerleave'));
    fixture.detectChanges();
    items(fixture)[1].dispatchEvent(new Event('focus'));
    fixture.detectChanges();
    items(fixture)[1].dispatchEvent(new Event('blur'));
    fixture.detectChanges();
    expect(items(fixture).every((item) => item.style.transform === 'scale(1)')).toBe(true);
  });

  it('NAV-020.S2: bottom by default is a horizontal row growing from the bottom; left and right are vertical columns growing from their edge', () => {
    const defaults = render(DefaultsHostComponent);
    expect(dock(defaults).getAttribute('aria-orientation')).toBe('horizontal');
    expect(dock(defaults).classList).not.toContain('flex-col');
    expect(items(defaults).every((item) => item.classList.contains('origin-bottom'))).toBe(true);
    defaults.destroy();

    const fixture = render(HostComponent, (host) => host.position.set('left'));
    expect(dock(fixture).getAttribute('aria-orientation')).toBe('vertical');
    expect(dock(fixture).classList).toContain('flex-col');
    expect(items(fixture).every((item) => item.classList.contains('origin-left'))).toBe(true);

    fixture.componentInstance.position.set('right');
    fixture.detectChanges();
    expect(dock(fixture).getAttribute('aria-orientation')).toBe('vertical');
    expect(dock(fixture).classList).toContain('flex-col');
    expect(items(fixture).every((item) => item.classList.contains('origin-right'))).toBe(true);
    expect(items(fixture).some((item) => item.classList.contains('origin-left'))).toBe(false);
  });

  it('NAV-020.S3: ariaLabel names the toolbar until ariaLabelledBy is set, which replaces it', () => {
    const defaults = render(DefaultsHostComponent);
    expect(dock(defaults).getAttribute('role')).toBe('toolbar');
    expect(dock(defaults).getAttribute('aria-label')).toBe('Apps');
    expect(dock(defaults).hasAttribute('aria-labelledby')).toBe(false);
    defaults.destroy();

    const fixture = render(HostComponent, (host) => host.ariaLabelledBy.set('dock-title'));
    expect(dock(fixture).getAttribute('aria-labelledby')).toBe('dock-title');
    expect(dock(fixture).hasAttribute('aria-label')).toBe(false);
  });

  it('NAV-020.S4: dockFocus emits when focus enters, nothing on moves between items, dockBlur when focus leaves', () => {
    const fixture = TestBed.createComponent(HostComponent);
    document.body.appendChild(fixture.nativeElement);
    fixture.detectChanges();
    const outside = (fixture.nativeElement as HTMLElement).querySelector<HTMLButtonElement>('#outside')!;
    const events = fixture.componentInstance.events;

    outside.focus();
    items(fixture)[0].focus();
    fixture.detectChanges();
    expect(events).toEqual(['focus:focusin']);

    items(fixture)[0].dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
    fixture.detectChanges();
    expect(document.activeElement).toBe(items(fixture)[1]);
    expect(events).toEqual(['focus:focusin']);

    outside.focus();
    fixture.detectChanges();
    expect(events).toEqual(['focus:focusin', 'blur:focusout']);
  });

  it('NAV-020.S5: the #item template receives the item and its index and replaces the default icon', () => {
    const fixture = render(TemplateHostComponent);
    const rendered = items(fixture);
    expect(rendered.map((item) => item.querySelector('.custom-item')?.textContent?.trim())).toEqual([
      'Finder-0',
      'Mail-1',
      'Trash-2',
    ]);
    expect(rendered.every((item) => item.querySelector('med-icon') === null)).toBe(true);
  });
});
