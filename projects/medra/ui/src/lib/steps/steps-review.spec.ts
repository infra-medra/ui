import { Component, ChangeDetectionStrategy } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MED_MENU_LINK_STRATEGY, MenuLinkStrategy } from '@medra.dev/ui/menu';
import { StepsComponent } from './steps.component';
import { StepItem } from './steps.types';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [StepsComponent],
  template: `<med-steps [items]="items" [(activeIndex)]="activeIndex" />`,
})
class RouterHostComponent {
  items: StepItem[] = [
    { label: 'Cart' },
    { label: 'Payment', routerLink: '/payment' },
    { label: 'Help', routerLink: '/help', target: '_blank' },
  ];
  activeIndex = 0;
}

function stubStrategy(): MenuLinkStrategy & { navigate: jest.Mock } {
  return { href: (link) => `/app${String(link)}`, navigate: jest.fn(), isActive: () => false };
}

function link(fixture: ComponentFixture<unknown>, label: string): HTMLAnchorElement {
  return Array.from((fixture.nativeElement as HTMLElement).querySelectorAll('a')).find((a) =>
    a.textContent?.includes(label),
  )!;
}

/** Click without the browser's default action, so jsdom never tries to follow the link. */
function click(element: HTMLElement, init: MouseEventInit = {}): void {
  const event = new MouseEvent('click', { bubbles: true, cancelable: true, button: 0, ...init });
  element.addEventListener('click', (e) => e.preventDefault(), { once: true });
  element.dispatchEvent(event);
}

describe('Steps router step activation', () => {
  let strategy: MenuLinkStrategy & { navigate: jest.Mock };

  function create(): ComponentFixture<RouterHostComponent> {
    strategy = stubStrategy();
    TestBed.configureTestingModule({
      providers: [{ provide: MED_MENU_LINK_STRATEGY, useValue: strategy }],
    });
    const fixture = TestBed.createComponent(RouterHostComponent);
    fixture.detectChanges();
    return fixture;
  }

  it('a Ctrl-click on a router step leaves activeIndex unchanged', () => {
    const fixture = create();
    click(link(fixture, 'Payment'), { ctrlKey: true });
    fixture.detectChanges();
    expect(strategy.navigate).not.toHaveBeenCalled();
    expect(fixture.componentInstance.activeIndex).toBe(0);
  });

  it('a click on a router step with target _blank leaves activeIndex unchanged', () => {
    const fixture = create();
    click(link(fixture, 'Help'));
    fixture.detectChanges();
    expect(strategy.navigate).not.toHaveBeenCalled();
    expect(fixture.componentInstance.activeIndex).toBe(0);
  });

  it('a plain click on a router step still selects it', () => {
    const fixture = create();
    click(link(fixture, 'Payment'));
    fixture.detectChanges();
    expect(strategy.navigate).toHaveBeenCalledWith('/payment');
    expect(fixture.componentInstance.activeIndex).toBe(1);
  });
});
