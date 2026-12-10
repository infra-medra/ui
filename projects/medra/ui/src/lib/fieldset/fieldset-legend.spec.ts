import { Component, ChangeDetectionStrategy } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FieldsetComponent } from './fieldset.component';
import { FieldsetLegendDirective } from './fieldset.directives';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [FieldsetComponent, FieldsetLegendDirective],
  template: `
    <med-fieldset legend="Plain legend">
      <span medFieldsetLegend class="legend-marker">Rich <b>legend</b></span>
      <p>Body</p>
    </med-fieldset>
  `,
})
class RichLegendHostComponent {}

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [FieldsetComponent],
  template: `
    <med-fieldset legend="Indicator" toggleable>
      <ng-template #toggleIcon let-collapsed>
        <span class="indicator">{{ collapsed ? 'closed' : 'open' }}</span>
      </ng-template>
      <p>Body</p>
    </med-fieldset>
  `,
})
class ToggleIconHostComponent {}

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [FieldsetComponent],
  template: `
    <med-fieldset legend="Classes" legendClass="px-3" contentClass="pt-4">
      <p>Body</p>
    </med-fieldset>
  `,
})
class ClassesHostComponent {}

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [FieldsetComponent, FieldsetLegendDirective],
  template: `
    <med-fieldset class="outer" legend="Outer legend">
      <med-fieldset class="inner" legend="Inner plain">
        <span medFieldsetLegend class="inner-rich">Inner rich</span>
        <p>Inner body</p>
      </med-fieldset>
    </med-fieldset>
  `,
})
class NestedHostComponent {}

function render<T>(host: new () => T): ComponentFixture<T> {
  const fixture = TestBed.createComponent(host);
  fixture.detectChanges();
  return fixture;
}

function createFieldset(): ComponentFixture<FieldsetComponent> {
  const fixture = TestBed.createComponent(FieldsetComponent);
  fixture.componentRef.setInput('legend', 'Invoice');
  fixture.detectChanges();
  return fixture;
}

function root(fixture: ComponentFixture<unknown>): HTMLElement {
  return fixture.nativeElement as HTMLElement;
}

function content(el: HTMLElement): HTMLElement {
  return el.querySelector<HTMLElement>('[id^="med-fieldset-content-"]')!;
}

describe('Fieldset legend', () => {
  // @scenario CNT-004.S1
  it('CNT-004.S1: clicking the legend of a toggleable fieldset collapses it', () => {
    const fixture = createFieldset();
    fixture.componentRef.setInput('toggleable', true);
    fixture.detectChanges();

    root(fixture).querySelector<HTMLElement>('legend')!.click();
    fixture.detectChanges();

    expect(fixture.componentInstance.collapsed()).toBe(true);
    expect(content(root(fixture)).hidden).toBe(true);
  });

  // @scenario CNT-004.S2
  it('CNT-004.S2: a rich legend replaces the string, inside the label that names the fieldset', () => {
    const fixture = render(RichLegendHostComponent);
    const fieldset = root(fixture).querySelector('fieldset')!;
    const legend = root(fixture).querySelector('legend')!;

    expect(legend.querySelector('.legend-marker')).not.toBeNull();
    expect(legend.textContent).not.toContain('Plain legend');
    const labelId = fieldset.getAttribute('aria-labelledby')!;
    expect(labelId).toBeTruthy();
    const label = root(fixture).querySelector<HTMLElement>(`#${labelId}`)!;
    expect(label.querySelector('.legend-marker')).not.toBeNull();
  });

  // @scenario CNT-004.S3
  it('CNT-004.S3: without toggleable, the legend does not toggle, there is no button and the content has no role', () => {
    const fixture = createFieldset();
    root(fixture).querySelector<HTMLElement>('legend')!.click();
    fixture.detectChanges();

    expect(fixture.componentInstance.collapsed()).toBe(false);
    expect(root(fixture).querySelector('button')).toBeNull();
    expect(content(root(fixture)).hasAttribute('role')).toBe(false);
    expect(content(root(fixture)).hasAttribute('aria-labelledby')).toBe(false);
  });

  // @scenario CNT-004.S4
  it('CNT-004.S4: the group is named by the legend text alone and the content is a region named by it', () => {
    const fixture = createFieldset();
    fixture.componentRef.setInput('toggleable', true);
    fixture.detectChanges();
    const fieldset = root(fixture).querySelector('fieldset')!;
    const legend = root(fixture).querySelector('legend')!;

    const labelId = fieldset.getAttribute('aria-labelledby')!;
    expect(labelId).toBeTruthy();
    const label = root(fixture).querySelector<HTMLElement>(`#${labelId}`)!;
    expect(legend.contains(label)).toBe(true);
    expect(label.textContent?.trim()).toBe('Invoice');
    expect(label.querySelector('button')).toBeNull();

    expect(content(root(fixture)).getAttribute('role')).toBe('region');
    expect(content(root(fixture)).getAttribute('aria-labelledby')).toBe(labelId);
  });

  // @scenario CNT-004.S5
  it('CNT-004.S5: a #toggleIcon template replaces the chevron and receives collapsed', () => {
    const fixture = render(ToggleIconHostComponent);
    const button = root(fixture).querySelector<HTMLButtonElement>('button[aria-controls]')!;
    expect(button.querySelector('.indicator')?.textContent).toBe('open');
    expect(button.querySelector('med-icon')).toBeNull();

    button.click();
    fixture.detectChanges();
    expect(button.querySelector('.indicator')?.textContent).toBe('closed');
  });

  // @scenario CNT-004.S6
  it('CNT-004.S6: legendClass and contentClass replace the default paddings they conflict with', () => {
    const fixture = render(ClassesHostComponent);
    const legend = root(fixture).querySelector('legend')!;
    expect(legend.classList.contains('px-3')).toBe(true);
    expect(legend.classList.contains('px-2')).toBe(false);
    const body = content(root(fixture));
    expect(body.classList.contains('pt-4')).toBe(true);
    expect(body.classList.contains('pt-2')).toBe(false);
  });

  // @scenario CNT-004.S7
  it("CNT-004.S7: a nested fieldset's rich legend does not replace the outer legend string", () => {
    const fixture = render(NestedHostComponent);
    const outerLegend = root(fixture).querySelector<HTMLElement>(
      'med-fieldset.outer > fieldset > legend',
    )!;
    const innerLegend = root(fixture).querySelector<HTMLElement>('med-fieldset.inner legend')!;

    expect(outerLegend.textContent?.trim()).toBe('Outer legend');
    expect(innerLegend.querySelector('.inner-rich')).not.toBeNull();
    expect(innerLegend.textContent).not.toContain('Inner plain');
  });
});
