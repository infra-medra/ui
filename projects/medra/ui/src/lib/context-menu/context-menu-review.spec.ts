import { Component, signal, ChangeDetectionStrategy } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { OverlayModule } from '@angular/cdk/overlay';
import { ContextMenuDirective } from './context-menu.directive';
import { TieredMenuItem } from '../tiered-menu/tiered-menu.types';

const ITEMS: TieredMenuItem[] = [{ label: 'Rename' }, { label: 'Delete' }];

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [ContextMenuDirective],
  template: `
    @if (present()) {
      <div class="host" [medContextMenu]="items" [global]="global" (hidden)="hiddenCount.set(hiddenCount() + 1)">Host</div>
    }
    <main class="outside">
      <p class="paragraph">Somewhere else on the page</p>
      <svg class="icon" viewBox="0 0 10 10"><circle cx="5" cy="5" r="4" /></svg>
    </main>
  `,
})
class HostComponent {
  items: TieredMenuItem[] = ITEMS;
  global = false;
  readonly present = signal(true);
  readonly hiddenCount = signal(0);
}

function query<T extends Element>(fixture: ComponentFixture<unknown>, selector: string): T {
  return (fixture.nativeElement as HTMLElement).querySelector(selector) as T;
}

function panels(): HTMLElement[] {
  return Array.from(document.querySelectorAll('.cdk-overlay-container [role="menu"]'));
}

function mouse(el: Element, type: string, button = 0): MouseEvent {
  const event = new MouseEvent(type, { bubbles: true, cancelable: true, composed: true, button, clientX: 5, clientY: 5 });
  el.dispatchEvent(event);
  return event;
}

/** A real right-click: pointerdown, contextmenu, then the trailing auxclick. */
function rightClick(el: Element): void {
  mouse(el, 'pointerdown', 2);
  mouse(el, 'contextmenu', 2);
  mouse(el, 'auxclick', 2);
}

/** A real left click: pointerdown, then click. */
function leftClick(el: Element): void {
  mouse(el, 'pointerdown');
  mouse(el, 'click');
}

describe('ContextMenu review fixes', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [OverlayModule, HostComponent] });
  });

  afterEach(() => {
    document.querySelectorAll('.cdk-overlay-container').forEach((el) => el.remove());
  });

  function create(configure?: (host: HostComponent) => void): ComponentFixture<HostComponent> {
    const fixture = TestBed.createComponent(HostComponent);
    configure?.(fixture.componentInstance);
    fixture.detectChanges();
    return fixture;
  }

  describe('global right-click outside the host', () => {
    it('stays open after the trailing auxclick, and a later click on the same element closes it', () => {
      const fixture = create((host) => (host.global = true));
      const paragraph = query<HTMLElement>(fixture, '.paragraph');

      rightClick(paragraph);
      fixture.detectChanges();
      expect(panels()).toHaveLength(1);

      leftClick(paragraph);
      fixture.detectChanges();
      expect(panels()).toHaveLength(0);
    });

    it('a later click on the layout container that was right-clicked closes it', () => {
      const fixture = create((host) => (host.global = true));
      const main = query<HTMLElement>(fixture, '.outside');

      rightClick(main);
      fixture.detectChanges();
      expect(panels()).toHaveLength(1);

      leftClick(query<HTMLElement>(fixture, '.paragraph'));
      fixture.detectChanges();
      expect(panels()).toHaveLength(0);
    });

    it('stays open after the trailing auxclick on an SVG element', () => {
      const fixture = create((host) => (host.global = true));
      const circle = query<SVGElement>(fixture, '.icon circle');

      rightClick(circle);
      fixture.detectChanges();
      expect(panels()).toHaveLength(1);
    });
  });

  describe('hidden', () => {
    function openLocal(fixture: ComponentFixture<HostComponent>): void {
      rightClick(query<HTMLElement>(fixture, '.host'));
      fixture.detectChanges();
      expect(panels()).toHaveLength(1);
    }

    it('is emitted after an item is chosen', () => {
      const fixture = create();
      openLocal(fixture);
      const rename = Array.from(panels()[0].querySelectorAll<HTMLElement>('[role="menuitem"]')).find((el) =>
        el.textContent?.includes('Rename'),
      )!;
      mouse(rename, 'pointerdown');
      fixture.detectChanges();
      expect(panels()).toHaveLength(0);
      expect(fixture.componentInstance.hiddenCount()).toBe(1);
    });

    it('is emitted after an outside click', () => {
      const fixture = create();
      openLocal(fixture);
      leftClick(query<HTMLElement>(fixture, '.paragraph'));
      fixture.detectChanges();
      expect(panels()).toHaveLength(0);
      expect(fixture.componentInstance.hiddenCount()).toBe(1);
    });

    it('is emitted when the host is destroyed', () => {
      const fixture = create();
      openLocal(fixture);
      fixture.componentInstance.present.set(false);
      fixture.detectChanges();
      expect(panels()).toHaveLength(0);
      expect(fixture.componentInstance.hiddenCount()).toBe(1);
    });
  });
});
