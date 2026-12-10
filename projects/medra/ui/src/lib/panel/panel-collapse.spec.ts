import { Component, signal, ChangeDetectionStrategy } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PanelComponent } from './panel.component';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [PanelComponent],
  template: `
    <med-panel
      header="Billing"
      toggleable
      [(collapsed)]="collapsed"
      (beforeToggle)="log('before', $event)"
      (afterToggle)="log('after', $event)"
      (collapsedChange)="log('change', $event)"
    >
      <p>Body</p>
    </med-panel>
  `,
})
class EventsHostComponent {
  readonly collapsed = signal(false);
  readonly events: string[] = [];
  /** `collapsed` as the host sees it when each event arrives. */
  readonly seenState: boolean[] = [];

  log(name: string, value: boolean): void {
    this.events.push(`${name}:${value}`);
    this.seenState.push(this.collapsed());
  }
}

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [PanelComponent],
  template: `
    <med-panel class="toggleable" header="Billing" toggleable><p>Body</p></med-panel>
    <med-panel class="static" header="Notes"><p>Body</p></med-panel>
  `,
})
class RegionHostComponent {}

function render<T>(host: new () => T): ComponentFixture<T> {
  const fixture = TestBed.createComponent(host);
  fixture.detectChanges();
  return fixture;
}

function createPanel(): ComponentFixture<PanelComponent> {
  const fixture = TestBed.createComponent(PanelComponent);
  fixture.componentRef.setInput('header', 'Account');
  fixture.detectChanges();
  return fixture;
}

function root(fixture: ComponentFixture<unknown>): HTMLElement {
  return fixture.nativeElement as HTMLElement;
}

function headerRow(fixture: ComponentFixture<unknown>): HTMLElement {
  return root(fixture).querySelector('h3')!.parentElement as HTMLElement;
}

function content(el: HTMLElement): HTMLElement {
  return el.querySelector<HTMLElement>('[id^="med-panel-content-"]')!;
}

describe('Panel collapse', () => {
  // @scenario CNT-002.S1
  it('CNT-002.S1: clicking the header of an expanded toggleable panel collapses it', () => {
    const fixture = createPanel();
    fixture.componentRef.setInput('toggleable', true);
    fixture.detectChanges();

    headerRow(fixture).click();
    fixture.detectChanges();

    expect(fixture.componentInstance.collapsed()).toBe(true);
    expect(root(fixture).querySelector('button')!.getAttribute('aria-expanded')).toBe('false');
    expect(content(root(fixture)).hidden).toBe(true);
  });

  // @scenario CNT-002.S2
  it('CNT-002.S2: a panel that is not toggleable ignores header clicks and has no toggle button', () => {
    const fixture = createPanel();
    headerRow(fixture).click();
    fixture.detectChanges();

    expect(fixture.componentInstance.collapsed()).toBe(false);
    expect(root(fixture).querySelector('button')).toBeNull();
  });

  // @scenario CNT-002.S3
  it('CNT-002.S3: clicking the toggle button toggles exactly once', () => {
    const fixture = createPanel();
    fixture.componentRef.setInput('toggleable', true);
    fixture.detectChanges();
    const changes: boolean[] = [];
    fixture.componentInstance.collapsed.subscribe((value) => changes.push(value));

    root(fixture).querySelector('button')!.click();
    fixture.detectChanges();

    expect(changes).toEqual([true]);
    expect(fixture.componentInstance.collapsed()).toBe(true);
  });

  // @scenario CNT-002.S4
  it('CNT-002.S4: the toggle button uses the custom expand and collapse labels', () => {
    const fixture = createPanel();
    fixture.componentRef.setInput('toggleable', true);
    fixture.componentRef.setInput('expandLabel', 'Show billing');
    fixture.componentRef.setInput('collapseLabel', 'Hide billing');
    fixture.detectChanges();
    const button = root(fixture).querySelector('button')!;
    expect(button.getAttribute('aria-label')).toBe('Hide billing');

    button.click();
    fixture.detectChanges();
    expect(button.getAttribute('aria-label')).toBe('Show billing');
  });

  // @scenario CNT-002.S5
  it('CNT-002.S5: a user toggle emits beforeToggle before the change and afterToggle after it; a host write emits neither', () => {
    const fixture = render(EventsHostComponent);
    const host = fixture.componentInstance;

    root(fixture).querySelector<HTMLElement>('h3')!.parentElement!.click();
    fixture.detectChanges();

    expect(host.events.filter((e) => !e.startsWith('change'))).toEqual([
      'before:false',
      'after:true',
    ]);
    const beforeIndex = host.events.indexOf('before:false');
    expect(host.seenState[beforeIndex]).toBe(false);
    expect(host.events.indexOf('before:false')).toBeLessThan(host.events.indexOf('change:true'));
    expect(host.collapsed()).toBe(true);

    host.events.length = 0;
    host.collapsed.set(false);
    fixture.detectChanges();
    expect(host.events.filter((e) => e.startsWith('before') || e.startsWith('after'))).toEqual([]);
    expect(content(root(fixture)).hidden).toBe(false);
  });

  // @scenario CNT-002.S6
  it('CNT-002.S6: a toggleable panel content is a region named by its heading; a static panel content has no role', () => {
    const fixture = render(RegionHostComponent);
    const toggleable = root(fixture).querySelector<HTMLElement>('med-panel.toggleable')!;
    const staticPanel = root(fixture).querySelector<HTMLElement>('med-panel.static')!;

    const region = content(toggleable);
    expect(region.getAttribute('role')).toBe('region');
    const labelledBy = region.getAttribute('aria-labelledby');
    expect(labelledBy).toBeTruthy();
    const heading = toggleable.querySelector<HTMLElement>(`#${labelledBy}`)!;
    expect(heading).not.toBeNull();
    expect(heading.tagName).toMatch(/^H[2-6]$/);
    expect(heading.textContent?.trim()).toBe('Billing');

    const plain = content(staticPanel);
    expect(plain.hasAttribute('role')).toBe(false);
    expect(plain.hasAttribute('aria-labelledby')).toBe(false);
  });
});
