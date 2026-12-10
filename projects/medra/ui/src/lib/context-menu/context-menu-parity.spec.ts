import { Component, ViewChild, ChangeDetectionStrategy } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { OverlayModule } from '@angular/cdk/overlay';
import { ContextMenuDirective } from './context-menu.directive';
import { TieredMenuComponent } from '../tiered-menu/tiered-menu.component';
import { TieredMenuItem } from '../tiered-menu/tiered-menu.types';

const ITEMS: TieredMenuItem[] = [
  { label: 'Share', items: [{ label: 'Copy link' }, { label: 'Email' }] },
  { label: 'Rename' },
  { separator: true },
  { label: 'Delete', class: 'text-danger-600' },
];

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [ContextMenuDirective],
  template: `
    <div
      class="target"
      tabindex="0"
      [medContextMenu]="items"
      [contextMenuItemTemplate]="useTemplate ? itemTpl : null"
      [contextMenuAriaLabel]="ariaLabel"
      [contextMenuAriaLabelledBy]="ariaLabelledBy"
      (shown)="shownCount = shownCount + 1"
      (hidden)="hiddenCount = hiddenCount + 1"
    >
      Right-click me
    </div>
    <ng-template #itemTpl let-item let-hasSubmenu="hasSubmenu">
      <span class="custom-item">{{ item.label }}|{{ hasSubmenu }}</span>
    </ng-template>
  `,
})
class HostComponent {
  @ViewChild(ContextMenuDirective) contextMenu!: ContextMenuDirective;
  items: TieredMenuItem[] = ITEMS;
  useTemplate = false;
  ariaLabel: string | null = null;
  ariaLabelledBy: string | null = null;
  shownCount = 0;
  hiddenCount = 0;
}

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [TieredMenuComponent],
  template: `<med-tiered-menu [items]="items" [popup]="false" />`,
})
class TieredHostComponent {
  items: TieredMenuItem[] = ITEMS;
}

function target(fixture: ComponentFixture<unknown>): HTMLElement {
  return (fixture.nativeElement as HTMLElement).querySelector('.target') as HTMLElement;
}

function rightClick(el: HTMLElement): MouseEvent {
  const event = new MouseEvent('contextmenu', { bubbles: true, cancelable: true, clientX: 10, clientY: 10 });
  el.dispatchEvent(event);
  return event;
}

function keydown(el: HTMLElement, init: KeyboardEventInit): void {
  el.dispatchEvent(new KeyboardEvent('keydown', { bubbles: true, cancelable: true, ...init }));
}

function panels(): HTMLElement[] {
  return Array.from(document.querySelectorAll('.cdk-overlay-container [role="menu"]'));
}

function row(panel: HTMLElement, label: string): HTMLElement {
  return Array.from(panel.querySelectorAll<HTMLElement>('[role="menuitem"]')).find((el) => el.textContent?.includes(label))!;
}

describe('ContextMenu parity', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [OverlayModule, HostComponent, TieredHostComponent] });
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

  // @scenario NAV-009.S1
  it('NAV-009.S1: Shift+F10 on the focused element opens the menu', () => {
    const fixture = create();
    target(fixture).focus();
    keydown(target(fixture), { key: 'F10', shiftKey: true });
    fixture.detectChanges();
    expect(panels()).toHaveLength(1);
  });

  // @scenario NAV-009.S2
  it('NAV-009.S2: with no items, a right-click leaves the native menu alone', () => {
    const fixture = create((host) => (host.items = []));
    const event = rightClick(target(fixture));
    fixture.detectChanges();
    expect(event.defaultPrevented).toBe(false);
    expect(panels()).toHaveLength(0);
  });

  // @scenario NAV-009.S3
  it('NAV-009.S3: emits shown once on open and hidden once on close', () => {
    const fixture = create();
    rightClick(target(fixture));
    fixture.detectChanges();
    expect(fixture.componentInstance.shownCount).toBe(1);
    expect(fixture.componentInstance.hiddenCount).toBe(0);

    keydown(panels()[0], { key: 'Escape' });
    fixture.detectChanges();
    expect(panels()).toHaveLength(0);
    expect(fixture.componentInstance.shownCount).toBe(1);
    expect(fixture.componentInstance.hiddenCount).toBe(1);
  });

  // @scenario NAV-009.S4
  it('NAV-009.S4: the item template renders in every row, submenus included, with hasSubmenu', () => {
    const fixture = create((host) => (host.useTemplate = true));
    rightClick(target(fixture));
    fixture.detectChanges();

    const root = panels()[0];
    const rootRows = Array.from(root.querySelectorAll('[role="menuitem"]'));
    expect(rootRows).toHaveLength(3);
    expect(rootRows.map((el) => el.querySelector('.custom-item')?.textContent?.trim())).toEqual([
      'Share|true',
      'Rename|false',
      'Delete|false',
    ]);

    keydown(root, { key: 'ArrowRight' });
    fixture.detectChanges();
    expect(panels()).toHaveLength(2);
    const subRows = Array.from(panels()[1].querySelectorAll('[role="menuitem"]'));
    expect(subRows.map((el) => el.querySelector('.custom-item')?.textContent?.trim())).toEqual([
      'Copy link|false',
      'Email|false',
    ]);
  });

  // @scenario NAV-009.S5
  it('NAV-009.S5: contextMenuAriaLabel names the root menu, contextMenuAriaLabelledBy replaces it', () => {
    const labelled = create((host) => (host.ariaLabel = 'File actions'));
    rightClick(target(labelled));
    labelled.detectChanges();
    expect(panels()[0].getAttribute('aria-label')).toBe('File actions');
    labelled.componentInstance.contextMenu.close();
    labelled.detectChanges();

    const referenced = create((host) => {
      host.ariaLabel = 'File actions';
      host.ariaLabelledBy = 'file-actions-heading';
    });
    rightClick(target(referenced));
    referenced.detectChanges();
    expect(panels()[0].getAttribute('aria-labelledby')).toBe('file-actions-heading');
    expect(panels()[0].hasAttribute('aria-label')).toBe(false);
  });

  // @scenario NAV-009.S6
  it('NAV-009.S6: an item class is merged onto its row only', () => {
    const fixture = create();
    rightClick(target(fixture));
    fixture.detectChanges();
    const root = panels()[0];
    expect(row(root, 'Delete').classList).toContain('text-danger-600');
    expect(row(root, 'Rename').classList).not.toContain('text-danger-600');
  });

  it('a second right-click emits hidden for the old panel and shown for the new one', () => {
    const fixture = create();
    rightClick(target(fixture));
    fixture.detectChanges();
    rightClick(target(fixture));
    fixture.detectChanges();
    expect(panels()).toHaveLength(1);
    expect(fixture.componentInstance.shownCount).toBe(2);
    expect(fixture.componentInstance.hiddenCount).toBe(1);
  });

  it('close() emits hidden', () => {
    const fixture = create();
    rightClick(target(fixture));
    fixture.detectChanges();
    fixture.componentInstance.contextMenu.close();
    fixture.detectChanges();
    expect(fixture.componentInstance.hiddenCount).toBe(1);
  });

  it('does not name submenu panels', () => {
    const fixture = create((host) => (host.ariaLabel = 'File actions'));
    rightClick(target(fixture));
    fixture.detectChanges();
    keydown(panels()[0], { key: 'ArrowRight' });
    fixture.detectChanges();
    expect(panels()).toHaveLength(2);
    expect(panels()[1].hasAttribute('aria-label')).toBe(false);
  });

  it('TieredMenu renders an item class too', () => {
    const fixture = TestBed.createComponent(TieredHostComponent);
    fixture.detectChanges();
    const menu = (fixture.nativeElement as HTMLElement).querySelector('[role="menu"]') as HTMLElement;
    expect(row(menu, 'Delete').classList).toContain('text-danger-600');
  });
});
