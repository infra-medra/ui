import { Component, signal, ChangeDetectionStrategy } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProgressBarComponent } from './progress-bar.component';
import { ProgressBarMode, ProgressBarValuePosition } from './progress-bar.styles';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [ProgressBarComponent],
  template: `
    <med-progress-bar
      [value]="value()"
      [mode]="mode()"
      [showValue]="showValue()"
      [valuePosition]="valuePosition()"
      [valueClass]="valueClass()"
      [color]="color()"
      [ariaLabelledBy]="labelledBy()"
    />
  `,
})
class HostComponent {
  readonly value = signal(0);
  readonly mode = signal<ProgressBarMode>('determinate');
  readonly showValue = signal(false);
  readonly valuePosition = signal<ProgressBarValuePosition>('below');
  readonly valueClass = signal('');
  readonly color = signal<string | null>(null);
  readonly labelledBy = signal<string | null>(null);
}

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [ProgressBarComponent],
  template: `<med-progress-bar />`,
})
class BareHostComponent {}

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [ProgressBarComponent],
  template: `
    <med-progress-bar [value]="60" showValue valuePosition="inside">
      <ng-template #content let-value><span class="custom-label">{{ value }} of 100</span></ng-template>
    </med-progress-bar>
  `,
})
class TemplateHostComponent {}

function bar(fixture: ComponentFixture<unknown>): HTMLElement {
  return fixture.nativeElement.querySelector('[role="progressbar"]') as HTMLElement;
}

function fill(fixture: ComponentFixture<unknown>): HTMLElement {
  return bar(fixture).firstElementChild as HTMLElement;
}

/** Elements after the track inside the component host: the label shown below the bar, if any. */
function below(fixture: ComponentFixture<unknown>): Element[] {
  const host = fixture.nativeElement.querySelector('med-progress-bar') as HTMLElement;
  return [...host.children].filter((el) => el !== bar(fixture));
}

describe('ProgressBar parity', () => {
  let fixture: ComponentFixture<HostComponent>;
  let host: HostComponent;

  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [HostComponent, BareHostComponent, TemplateHostComponent] });
    fixture = TestBed.createComponent(HostComponent);
    host = fixture.componentInstance;
    fixture.detectChanges();
  });

  function render(): void {
    fixture.detectChanges();
    TestBed.tick();
  }

  // @scenario FBK-011.S1
  it('FBK-011.S1: defaults to aria-valuenow 0 and aria-label "Progress"', () => {
    const bare = TestBed.createComponent(BareHostComponent);
    bare.detectChanges();
    expect(bar(bare).getAttribute('aria-valuenow')).toBe('0');
    expect(bar(bare).getAttribute('aria-label')).toBe('Progress');
  });

  // @scenario FBK-011.S2
  it('FBK-011.S2: shows the value with its unit', () => {
    host.value.set(40);
    host.showValue.set(true);
    render();
    expect(fixture.nativeElement.textContent).toContain('40%');
  });

  // @scenario FBK-011.S3
  it('FBK-011.S3: indeterminate has no aria-valuenow and no numeric label', () => {
    host.value.set(40);
    host.showValue.set(true);
    host.mode.set('indeterminate');
    render();
    expect(bar(fixture).hasAttribute('aria-valuenow')).toBe(false);
    expect(fixture.nativeElement.textContent).not.toContain('40');
  });

  // @scenario FBK-011.S4
  it('FBK-011.S4: valuePosition inside shows the value inside the fill and nothing below', () => {
    host.value.set(40);
    host.showValue.set(true);
    host.valuePosition.set('inside');
    render();
    expect(fill(fixture).textContent?.trim()).toBe('40%');
    expect(below(fixture)).toHaveLength(0);
  });

  // @scenario FBK-011.S5
  it('FBK-011.S5: valueClass is merged onto the value label', () => {
    host.value.set(40);
    host.showValue.set(true);
    host.valueClass.set('font-bold');
    render();
    const label = below(fixture)[0] as HTMLElement;
    expect(label.textContent?.trim()).toBe('40%');
    expect(label.classList).toContain('font-bold');

    host.valuePosition.set('inside');
    render();
    const inside = fill(fixture).querySelector('span') as HTMLElement;
    expect(inside.classList).toContain('font-bold');
  });

  // @scenario FBK-011.S6
  it('FBK-011.S6: color sets the fill background in place of the severity color', () => {
    host.value.set(50);
    host.color.set('#7c3aed');
    render();
    expect(fill(fixture).style.backgroundColor).toBe('rgb(124, 58, 237)');
    expect([...fill(fixture).classList].some((c) => c.startsWith('bg-'))).toBe(false);
  });

  // @scenario FBK-011.S7
  it('FBK-011.S7: ariaLabelledBy replaces aria-label', () => {
    host.labelledBy.set('upload-title');
    render();
    expect(bar(fixture).getAttribute('aria-labelledby')).toBe('upload-title');
    expect(bar(fixture).hasAttribute('aria-label')).toBe(false);
  });

  it('renders the #content template inside the fill with valuePosition inside', () => {
    const tpl = TestBed.createComponent(TemplateHostComponent);
    tpl.detectChanges();
    expect(fill(tpl).querySelector('.custom-label')?.textContent).toBe('60 of 100');
    expect(below(tpl)).toHaveLength(0);
  });

  it('shows no label inside an indeterminate bar', () => {
    host.value.set(40);
    host.showValue.set(true);
    host.valuePosition.set('inside');
    host.mode.set('indeterminate');
    render();
    expect(bar(fixture).textContent?.trim()).toBe('');
  });

  it('colors the indeterminate segment with color', () => {
    host.mode.set('indeterminate');
    host.color.set('#7c3aed');
    render();
    expect(fill(fixture).style.backgroundColor).toBe('rgb(124, 58, 237)');
  });
});
