import { Component, ChangeDetectionStrategy } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import {
  MED_MENU_LINK_STRATEGY,
  MENU_ROUTER_LINK_MISSING_MESSAGE,
  MenuLinkStrategy,
} from '@medra.dev/ui/menu';
import { StepsComponent } from './steps.component';
import { StepItem } from './steps.types';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [StepsComponent],
  template: `
    <med-steps class="interactive" [items]="items" [(activeIndex)]="activeIndex" />
    <med-steps class="read-only" [items]="items" [readonly]="true" />
  `,
})
class StructureHostComponent {
  items: StepItem[] = [{ label: 'Cart' }, { label: 'Shipping' }, { label: 'Payment' }];
  activeIndex = 0;
}

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [StepsComponent],
  template: `<med-steps [items]="items" [(activeIndex)]="activeIndex" />`,
})
class RouterHostComponent {
  items: StepItem[] = [
    { label: 'Cart' },
    { label: 'Shipping' },
    { label: 'Payment', routerLink: '/payment' },
    { label: 'Confirm', routerLink: '/confirm', disabled: true },
  ];
  activeIndex = 0;
}

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [StepsComponent],
  template: `<med-steps [items]="items" />`,
})
class ClassHostComponent {
  items: StepItem[] = [
    { label: 'Cart', class: 'step-a' },
    { label: 'Shipping', class: 'step-b', disabled: true },
    { label: 'Payment', class: 'step-c', routerLink: '/payment' },
  ];
}

/** `href` prefixes the base href `/app`; every route reads as active, so a step marked `page` would show it. */
function stubStrategy(): MenuLinkStrategy & { navigate: jest.Mock } {
  return {
    href: (link) => `/app${String(link)}`,
    navigate: jest.fn(),
    isActive: () => true,
  };
}

function root(fixture: ComponentFixture<unknown>): HTMLElement {
  return fixture.nativeElement as HTMLElement;
}

function stepOf(fixture: ComponentFixture<unknown>, index: number): HTMLElement {
  const li = root(fixture).querySelectorAll('li')[index];
  return li.querySelector<HTMLElement>('a, button, :scope > span:not(.mx-3)')!;
}

describe('Steps links, structure and item classes', () => {
  function create<T>(
    type: new () => T,
    strategy: MenuLinkStrategy | null = stubStrategy(),
  ): ComponentFixture<T> {
    TestBed.configureTestingModule({
      providers: strategy ? [{ provide: MED_MENU_LINK_STRATEGY, useValue: strategy }] : [],
    });
    const fixture = TestBed.createComponent(type);
    fixture.detectChanges();
    return fixture;
  }

  // @scenario NAV-015.S4
  it('NAV-015.S4: an interactive list is a toolbar of role="none" items; a read-only list keeps its list roles', () => {
    const fixture = create(StructureHostComponent);
    const interactive = root(fixture).querySelector('med-steps.interactive ol')!;
    expect(interactive.getAttribute('role')).toBe('toolbar');
    const interactiveItems = Array.from(interactive.querySelectorAll('li'));
    expect(interactiveItems).toHaveLength(3);
    expect(interactiveItems.every((li) => li.getAttribute('role') === 'none')).toBe(true);

    const readOnly = root(fixture).querySelector('med-steps.read-only ol')!;
    expect(readOnly.hasAttribute('role')).toBe(false);
    const readOnlyItems = Array.from(readOnly.querySelectorAll('li'));
    expect(readOnlyItems).toHaveLength(3);
    expect(readOnlyItems.every((li) => !li.hasAttribute('role'))).toBe(true);
  });

  // @scenario NAV-015.S5
  it('NAV-015.S5: a routerLink step is a Router link that navigates, sets activeIndex and is never the current page', async () => {
    const strategy = stubStrategy();
    const fixture = create(RouterHostComponent, strategy);

    const payment = stepOf(fixture, 2);
    expect(payment.tagName).toBe('A');
    expect(payment.getAttribute('href')).toBe('/app/payment');
    expect(payment.getAttribute('aria-current')).toBeNull();

    const confirm = stepOf(fixture, 3);
    expect(confirm.tagName).toBe('SPAN');
    expect(root(fixture).querySelectorAll('a')).toHaveLength(1);

    const click = new MouseEvent('click', { bubbles: true, cancelable: true, button: 0 });
    payment.dispatchEvent(click);
    fixture.detectChanges();
    await fixture.whenStable();
    expect(click.defaultPrevented).toBe(true);
    expect(strategy.navigate).toHaveBeenCalledTimes(1);
    expect(strategy.navigate).toHaveBeenCalledWith('/payment');
    expect(fixture.componentInstance.activeIndex).toBe(2);
    expect(stepOf(fixture, 2).getAttribute('aria-current')).toBe('step');

    fixture.componentInstance.activeIndex = 0;
    fixture.changeDetectorRef.markForCheck();
    fixture.detectChanges();
    stepOf(fixture, 2).focus();
    const space = new KeyboardEvent('keydown', { key: ' ', bubbles: true, cancelable: true });
    stepOf(fixture, 2).dispatchEvent(space);
    fixture.detectChanges();
    expect(space.defaultPrevented).toBe(true);
    expect(strategy.navigate).toHaveBeenCalledTimes(2);
    expect(fixture.componentInstance.activeIndex).toBe(2);
    expect(stepOf(fixture, 2).getAttribute('aria-current')).toBe('step');
    expect(root(fixture).querySelector('[aria-current="page"]')).toBeNull();
  });

  // @scenario NAV-015.S6
  it("NAV-015.S6: an item's class is merged onto its button, span or link", () => {
    const fixture = create(ClassHostComponent);
    const cart = stepOf(fixture, 0);
    expect(cart.tagName).toBe('BUTTON');
    expect(cart.classList).toContain('step-a');
    const shipping = stepOf(fixture, 1);
    expect(shipping.tagName).toBe('SPAN');
    expect(shipping.classList).toContain('step-b');
    const payment = stepOf(fixture, 2);
    expect(payment.tagName).toBe('A');
    expect(payment.classList).toContain('step-c');
  });

  it('a router step without the Router integration throws the configuration error', () => {
    expect(() => create(RouterHostComponent, null)).toThrow(MENU_ROUTER_LINK_MISSING_MESSAGE);
  });
});
