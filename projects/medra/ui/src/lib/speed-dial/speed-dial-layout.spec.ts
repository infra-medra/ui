import { Component, signal, ChangeDetectionStrategy } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { IconComponent } from '../icon/icon.component';
import { MenuItem } from '../menu/menu.types';
import { SpeedDialComponent } from './speed-dial.component';
import { SpeedDialDirection } from './speed-dial.styles';

const ITEMS: MenuItem[] = [
  { label: 'Edit', icon: 'pencil' },
  { label: 'Share', icon: 'share' },
];

const THREE_ITEMS: MenuItem[] = [...ITEMS, { label: 'Delete', icon: 'trash' }];

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [SpeedDialComponent],
  template: `
    <med-speed-dial
      [items]="items()"
      [type]="type()"
      [direction]="direction()"
      [radius]="100"
      [mask]="mask()"
      maskClass="fab-mask"
      [transitionDelay]="transitionDelay()"
      [showIcon]="showIcon()"
      [hideIcon]="hideIcon()"
      [rotateAnimation]="rotateAnimation()"
    />
  `,
})
class HostComponent {
  readonly items = signal<MenuItem[]>(ITEMS);
  readonly type = signal<'linear' | 'circle' | 'semi-circle' | 'quarter-circle'>('linear');
  readonly direction = signal<SpeedDialDirection>('up');
  readonly mask = signal(false);
  readonly transitionDelay = signal(0);
  readonly showIcon = signal<string | undefined>(undefined);
  readonly hideIcon = signal<string | undefined>(undefined);
  readonly rotateAnimation = signal(true);
}

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [SpeedDialComponent],
  template: `
    <med-speed-dial [items]="items">
      <ng-template #button let-open
        ><span class="custom-button">open:{{ open }}</span></ng-template
      >
      <ng-template #item let-item let-index="index"
        ><span class="custom-item">{{ item.label }}:{{ index }}</span></ng-template
      >
    </med-speed-dial>
  `,
})
class TemplateHostComponent {
  readonly items = ITEMS;
}

/** Leaves `rotateAnimation` and `hideIcon` unbound, so their defaults apply. */
@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [SpeedDialComponent],
  template: `<med-speed-dial [items]="items" mask maskClass="fab-mask" />`,
})
class RotationDefaultsHostComponent {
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

function backdrop(fixture: ComponentFixture<unknown>): HTMLElement | null {
  return root(fixture).querySelector<HTMLElement>('med-speed-dial div.fixed');
}

/** The main button's own icon element. */
function mainIcon(fixture: ComponentFixture<unknown>): HTMLElement | null {
  return mainButton(fixture).querySelector<HTMLElement>('med-icon');
}

describe('SpeedDial layout, mask, icons and templates', () => {
  beforeEach(() => {
    HTMLElement.prototype.animate = jest
      .fn()
      .mockReturnValue({ finished: Promise.resolve() }) as unknown as HTMLElement['animate'];
  });

  afterEach(() => {
    delete (HTMLElement.prototype as { animate?: unknown }).animate;
  });

  function create<T>(type: new () => T, configure?: (host: T) => void): ComponentFixture<T> {
    const fixture = TestBed.createComponent(type);
    configure?.(fixture.componentInstance);
    fixture.detectChanges();
    return fixture;
  }

  function open(fixture: ComponentFixture<unknown>): void {
    mainButton(fixture).click();
    fixture.detectChanges();
  }

  // @scenario BTN-012.S1
  it('BTN-012.S1: with mask on, opening shows a backdrop whose click closes the dial', () => {
    const fixture = create(HostComponent, (host) => host.mask.set(true));
    expect(backdrop(fixture)).toBeNull();
    open(fixture);
    expect(backdrop(fixture)).not.toBeNull();
    backdrop(fixture)!.click();
    fixture.detectChanges();
    expect(mainButton(fixture).getAttribute('aria-expanded')).toBe('false');
  });

  // @scenario BTN-012.S2
  it('BTN-012.S2: transitionDelay 50 delays item N by 50 times its index', () => {
    const fixture = create(HostComponent, (host) => {
      host.items.set(THREE_ITEMS);
      host.transitionDelay.set(50);
    });
    expect(items(fixture).map((item) => item.style.transitionDelay)).toEqual([
      '0ms',
      '50ms',
      '100ms',
    ]);
  });

  // @scenario BTN-012.S3
  it('BTN-012.S3: opening swaps showIcon for hideIcon', () => {
    const fixture = create(HostComponent, (host) => {
      host.showIcon.set('plus');
      host.hideIcon.set('x-mark');
    });
    const icon = () =>
      fixture.debugElement.query(By.directive(IconComponent)).componentInstance as IconComponent;
    expect(icon().name()).toBe('plus');
    open(fixture);
    expect(icon().name()).toBe('x-mark');
  });

  // @scenario BTN-012.S4
  it('BTN-012.S4: diagonal directions place a quarter circle between their two sides', () => {
    const fixture = create(HostComponent, (host) => host.type.set('quarter-circle'));
    open(fixture);
    const expected: Record<string, string[]> = {
      'up-left': ['translate(-100px, 0px)', 'translate(0px, -100px)'],
      'up-right': ['translate(0px, -100px)', 'translate(100px, 0px)'],
      'down-left': ['translate(0px, 100px)', 'translate(-100px, 0px)'],
      'down-right': ['translate(100px, 0px)', 'translate(0px, 100px)'],
    };
    for (const [direction, transforms] of Object.entries(expected)) {
      fixture.componentInstance.direction.set(direction as SpeedDialDirection);
      fixture.detectChanges();
      expect(items(fixture).map((item) => item.style.transform)).toEqual(transforms);
    }
  });

  it('the straight up quarter circle keeps its current positions', () => {
    const fixture = create(HostComponent, (host) => host.type.set('quarter-circle'));
    open(fixture);
    expect(items(fixture).map((item) => item.style.transform)).toEqual([
      'translate(-100px, 0px)',
      'translate(0px, -100px)',
    ]);
  });

  // @scenario BTN-012.S5
  it('BTN-012.S5: #button and #item templates replace the main icon and each item icon', () => {
    const fixture = create(TemplateHostComponent);
    expect(mainButton(fixture).querySelector('.custom-button')?.textContent?.trim()).toBe(
      'open:false',
    );
    expect(mainIcon(fixture)).toBeNull();

    open(fixture);
    expect(mainButton(fixture).querySelector('.custom-button')?.textContent?.trim()).toBe(
      'open:true',
    );
    const rendered = items(fixture);
    expect(rendered.map((item) => item.querySelector('.custom-item')?.textContent?.trim())).toEqual(
      ['Edit:0', 'Share:1'],
    );
    expect(rendered.every((item) => item.querySelector('med-icon') === null)).toBe(true);
  });

  // @scenario BTN-012.S6
  it('BTN-012.S6: maskClass reaches the backdrop and rotateAnimation false stops the icon rotation', () => {
    const defaults = create(RotationDefaultsHostComponent);
    open(defaults);
    expect(backdrop(defaults)?.classList).toContain('fab-mask');
    expect(mainIcon(defaults)?.querySelector('i')?.classList).toContain('rotate-45');
    defaults.destroy();

    const fixture = create(HostComponent, (host) => {
      host.mask.set(true);
      host.rotateAnimation.set(false);
    });
    open(fixture);
    expect(mainIcon(fixture)?.querySelector('i')?.classList).not.toContain('rotate-45');
  });
});
