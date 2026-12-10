import { Component, signal, ChangeDetectionStrategy } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PanelComponent } from './panel.component';
import {
  PanelFooterDirective,
  PanelHeaderDirective,
  PanelIconsDirective,
} from './panel.directives';

const SLOT_IMPORTS = [
  PanelComponent,
  PanelHeaderDirective,
  PanelIconsDirective,
  PanelFooterDirective,
];

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: SLOT_IMPORTS,
  template: `
    <med-panel header="Plain header" toggleable [(collapsed)]="collapsed">
      <div medPanelHeader class="rich-header"><span>Amy</span> <strong>Writer</strong></div>
      <button medPanelIcons type="button" class="settings-action" (click)="actions = actions + 1">
        Settings
      </button>
      <p>Body</p>
    </med-panel>
  `,
})
class RichHeaderHostComponent {
  readonly collapsed = signal(false);
  actions = 0;
}

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [PanelComponent],
  template: `
    <med-panel header="Indicator" toggleable>
      <ng-template #toggleIcon let-collapsed>
        <span class="indicator">{{ collapsed ? 'closed' : 'open' }}</span>
      </ng-template>
      <p>Body</p>
    </med-panel>
  `,
})
class ToggleIconHostComponent {}

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: SLOT_IMPORTS,
  template: `
    <med-panel
      class="with-footer"
      header="Footer"
      toggleable
      headerClass="py-4"
      contentClass="pt-0"
      footerClass="justify-end"
      [(collapsed)]="collapsed"
    >
      <p>Body</p>
      <div medPanelFooter class="footer-marker">Actions</div>
    </med-panel>
    <med-panel class="without-footer" header="No footer"><p>Body</p></med-panel>
  `,
})
class FooterHostComponent {
  readonly collapsed = signal(false);
}

function render<T>(host: new () => T): ComponentFixture<T> {
  const fixture = TestBed.createComponent(host);
  fixture.detectChanges();
  return fixture;
}

function createPanel(): ComponentFixture<PanelComponent> {
  const fixture = TestBed.createComponent(PanelComponent);
  fixture.componentRef.setInput('header', 'Hello');
  fixture.detectChanges();
  return fixture;
}

function root(fixture: ComponentFixture<unknown>): HTMLElement {
  return fixture.nativeElement as HTMLElement;
}

/** The panel's surface: the element whose children are the header row, the content and the footer. */
function surface(panel: HTMLElement): HTMLElement {
  return panel.firstElementChild as HTMLElement;
}

function content(panel: HTMLElement): HTMLElement {
  return panel.querySelector<HTMLElement>('[id^="med-panel-content-"]')!;
}

function headings(el: HTMLElement): HTMLElement[] {
  return Array.from(el.querySelectorAll<HTMLElement>('h1, h2, h3, h4, h5, h6'));
}

describe('Panel header layout', () => {
  // @scenario CNT-003.S1
  it('CNT-003.S1: with toggler="icon" only the button toggles', () => {
    const fixture = createPanel();
    fixture.componentRef.setInput('toggleable', true);
    fixture.componentRef.setInput('toggler', 'icon');
    fixture.detectChanges();

    root(fixture).querySelector('h3')!.parentElement!.click();
    fixture.detectChanges();
    expect(fixture.componentInstance.collapsed()).toBe(false);

    const changes: boolean[] = [];
    fixture.componentInstance.collapsed.subscribe((value) => changes.push(value));
    root(fixture).querySelector('button')!.click();
    fixture.detectChanges();
    expect(changes).toEqual([true]);
  });

  // @scenario CNT-003.S2
  it('CNT-003.S2: with iconPos="start" the toggle button is placed before the header text', () => {
    const fixture = createPanel();
    fixture.componentRef.setInput('toggleable', true);
    fixture.componentRef.setInput('iconPos', 'start');
    fixture.detectChanges();
    expect(root(fixture).querySelector('button')!.classList.contains('order-first')).toBe(true);
  });

  // @scenario CNT-003.S3
  it('CNT-003.S3: with showHeader false the header row is absent and the content still renders', () => {
    @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
      standalone: true,
      imports: [PanelComponent],
      template: `<med-panel header="Hidden" [showHeader]="false"
        ><p class="body-marker">Body</p></med-panel
      >`,
    })
    class HiddenHeaderHostComponent {}

    const fixture = render(HiddenHeaderHostComponent);
    expect(headings(root(fixture))).toHaveLength(0);
    expect(root(fixture).textContent).not.toContain('Hidden');
    expect(root(fixture).querySelector('.body-marker')?.textContent).toBe('Body');
    expect(content(root(fixture)).hidden).toBe(false);
  });

  // @scenario CNT-003.S4
  it('CNT-003.S4: rich header replaces the heading and names the region; header actions sit before the toggle and do not toggle', () => {
    const fixture = render(RichHeaderHostComponent);
    const panel = root(fixture).querySelector<HTMLElement>('med-panel')!;
    const row = surface(panel).firstElementChild as HTMLElement;

    expect(headings(panel)).toHaveLength(0);
    expect(panel.textContent).not.toContain('Plain header');
    const richHeader = panel.querySelector<HTMLElement>('.rich-header')!;
    expect(row.contains(richHeader)).toBe(true);
    const labelledBy = content(panel).getAttribute('aria-labelledby')!;
    expect(labelledBy).toBeTruthy();
    const title = panel.querySelector<HTMLElement>(`#${labelledBy}`)!;
    expect(title.contains(richHeader)).toBe(true);

    const action = panel.querySelector<HTMLButtonElement>('.settings-action')!;
    const toggle = panel.querySelector<HTMLButtonElement>('button[aria-controls]')!;
    expect(row.contains(action)).toBe(true);
    expect(action.compareDocumentPosition(toggle) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();

    action.click();
    fixture.detectChanges();
    expect(fixture.componentInstance.actions).toBe(1);
    expect(fixture.componentInstance.collapsed()).toBe(false);
    expect(content(panel).hidden).toBe(false);
  });

  // @scenario CNT-003.S5
  it('CNT-003.S5: a #toggleIcon template replaces the chevron and receives collapsed', () => {
    const fixture = render(ToggleIconHostComponent);
    const button = root(fixture).querySelector<HTMLButtonElement>('button[aria-controls]')!;
    expect(button.querySelector('.indicator')?.textContent).toBe('open');
    expect(button.querySelector('med-icon')).toBeNull();

    button.click();
    fixture.detectChanges();
    expect(button.querySelector('.indicator')?.textContent).toBe('closed');
  });

  // @scenario CNT-003.S6
  it('CNT-003.S6: the footer follows the content, region classes merge, and the footer hides when collapsed', () => {
    const fixture = render(FooterHostComponent);
    const withFooter = root(fixture).querySelector<HTMLElement>('med-panel.with-footer')!;
    const withoutFooter = root(fixture).querySelector<HTMLElement>('med-panel.without-footer')!;

    const [row, body, footer] = Array.from(surface(withFooter).children) as HTMLElement[];
    expect(surface(withFooter).children).toHaveLength(3);
    expect(row.classList.contains('py-4')).toBe(true);
    expect(row.classList.contains('py-3')).toBe(false);
    expect(row.classList.contains('px-4')).toBe(true);
    expect(body).toBe(content(withFooter));
    expect(body.classList.contains('pt-0')).toBe(true);
    expect(body.classList.contains('p-4')).toBe(true);
    expect(footer.querySelector('.footer-marker')).not.toBeNull();
    expect(footer.classList.contains('border-t')).toBe(true);
    expect(footer.classList.contains('justify-end')).toBe(true);
    expect(footer.hidden).toBe(false);

    expect(surface(withoutFooter).children).toHaveLength(2);
    expect(withoutFooter.querySelector('.border-t')).toBeNull();

    fixture.componentInstance.collapsed.set(true);
    fixture.detectChanges();
    expect(footer.hidden).toBe(true);
  });

  // @scenario CNT-003.S7
  it('CNT-003.S7: the header is an h3 by default and follows headerLevel', () => {
    const fixture = createPanel();
    expect(headings(root(fixture)).map((h) => h.tagName)).toEqual(['H3']);
    expect(headings(root(fixture))[0].textContent?.trim()).toBe('Hello');

    fixture.componentRef.setInput('headerLevel', 4);
    fixture.detectChanges();
    expect(headings(root(fixture)).map((h) => h.tagName)).toEqual(['H4']);
    expect(headings(root(fixture))[0].textContent?.trim()).toBe('Hello');
  });
});
