import { Component, ChangeDetectionStrategy } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MED_MENU_LINK_STRATEGY, MenuLinkStrategy } from '@medra.dev/ui/menu';
import { MenuItem } from '@medra.dev/ui/menu';
import { SpeedDialComponent } from './speed-dial.component';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [SpeedDialComponent],
  template: `<med-speed-dial [items]="items" />`,
})
class HostComponent {
  readonly items: MenuItem[] = [
    { label: 'Docs', url: 'https://example.com/docs' },
    { label: 'Reports', routerLink: '/reports' },
    { label: 'Help', url: 'https://example.com/help', target: '_blank' },
  ];
}

function link(fixture: ComponentFixture<unknown>, label: string): HTMLAnchorElement {
  return (fixture.nativeElement as HTMLElement).querySelector<HTMLAnchorElement>(
    `a[aria-label="${label}"]`,
  )!;
}

describe('SpeedDial link targets', () => {
  beforeEach(() => {
    const strategy: MenuLinkStrategy = {
      href: (route) => `/app${String(route)}`,
      navigate: jest.fn(),
      isActive: () => false,
    };
    TestBed.configureTestingModule({
      providers: [{ provide: MED_MENU_LINK_STRATEGY, useValue: strategy }],
    });
  });

  it('url and routerLink items without target render no target attribute; one with a target keeps it', () => {
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    expect(link(fixture, 'Docs').hasAttribute('target')).toBe(false);
    expect(link(fixture, 'Reports').hasAttribute('target')).toBe(false);
    expect(link(fixture, 'Help').getAttribute('target')).toBe('_blank');
  });
});
