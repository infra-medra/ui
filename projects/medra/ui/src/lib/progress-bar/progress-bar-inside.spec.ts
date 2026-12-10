import { Component, input, ChangeDetectionStrategy } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ButtonSeverity } from '../button/button.styles';
import { ProgressBarComponent } from './progress-bar.component';
import * as styles from './progress-bar.styles';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [ProgressBarComponent],
  template: `<med-progress-bar [value]="40" showValue valuePosition="inside" [severity]="severity()" />`,
})
class HostComponent {
  readonly severity = input<ButtonSeverity>('primary');
}

const DARK_LABEL: ButtonSeverity[] = ['primary', 'info', 'success', 'warn', 'help', 'danger'];
const LIGHT_LABEL: ButtonSeverity[] = ['secondary', 'contrast'];

describe('ProgressBar inside label', () => {
  beforeEach(() => TestBed.configureTestingModule({ imports: [HostComponent] }));

  function render(severity: ButtonSeverity): ComponentFixture<HostComponent> {
    const fixture = TestBed.createComponent(HostComponent);
    fixture.componentRef.setInput('severity', severity);
    fixture.detectChanges();
    return fixture;
  }

  function fill(fixture: ComponentFixture<HostComponent>): HTMLElement {
    return fixture.nativeElement.querySelector('[role="progressbar"] > div') as HTMLElement;
  }

  function label(fixture: ComponentFixture<HostComponent>): HTMLElement {
    return fill(fixture).querySelector('span') as HTMLElement;
  }

  it('keeps padding off the fill, so it stays proportional, and puts it on the label', () => {
    const fixture = render('primary');
    expect([...fill(fixture).classList].some((c) => /^p[xlr]?-/.test(c))).toBe(false);
    expect(label(fixture).classList).toContain('px-2');
  });

  it('exports the inside label color per severity', () => {
    const map = (styles as Record<string, unknown>)['PROGRESS_BAR_INSIDE_TEXT_CLASS'] as Record<ButtonSeverity, string> | undefined;
    expect(map).toBeDefined();
    for (const severity of DARK_LABEL) {
      expect(map![severity]).toBe('text-surface-950');
    }
    for (const severity of LIGHT_LABEL) {
      expect(map![severity]).toBe('text-white dark:text-surface-950');
    }
  });

  it.each([...DARK_LABEL, ...LIGHT_LABEL])('uses the %s entry on the rendered label', (severity) => {
    const map = (styles as Record<string, unknown>)['PROGRESS_BAR_INSIDE_TEXT_CLASS'] as Record<ButtonSeverity, string> | undefined;
    const fixture = render(severity);
    for (const cls of (map?.[severity] ?? 'missing-map').split(' ')) {
      expect(label(fixture).classList).toContain(cls);
    }
  });
});
