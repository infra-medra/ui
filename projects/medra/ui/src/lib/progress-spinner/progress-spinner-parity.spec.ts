import { Component, signal, ChangeDetectionStrategy } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProgressSpinnerComponent } from './progress-spinner.component';

const CIRCUMFERENCE = 2 * Math.PI * 20;

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [ProgressSpinnerComponent],
  template: `
    <med-progress-spinner
      [value]="value()"
      [min]="min()"
      [max]="max()"
      [showValue]="showValue()"
      [strokeWidth]="strokeWidth()"
      [animationDuration]="duration()"
      [fill]="fill()"
      [ariaLabelledBy]="labelledBy()"
    />
  `,
})
class HostComponent {
  readonly value = signal<number | null>(null);
  readonly min = signal(0);
  readonly max = signal(100);
  readonly showValue = signal(false);
  readonly strokeWidth = signal('5');
  readonly duration = signal<string | null>(null);
  readonly fill = signal<string | null>(null);
  readonly labelledBy = signal<string | null>(null);
}

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [ProgressSpinnerComponent],
  template: `<med-progress-spinner />`,
})
class BareHostComponent {}

describe('ProgressSpinner parity', () => {
  let fixture: ComponentFixture<HostComponent>;
  let host: HostComponent;

  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [HostComponent, BareHostComponent] });
    fixture = TestBed.createComponent(HostComponent);
    host = fixture.componentInstance;
    fixture.detectChanges();
  });

  function render(): void {
    fixture.detectChanges();
    TestBed.tick();
  }

  function svg(f: ComponentFixture<unknown> = fixture): SVGSVGElement {
    return f.nativeElement.querySelector('svg') as SVGSVGElement;
  }

  /** The arc: the last circle, drawn over the track. */
  function arc(): SVGCircleElement {
    const circles = svg().querySelectorAll('circle');
    return circles[circles.length - 1] as SVGCircleElement;
  }

  /** Share of the circle the arc covers, from its dash length. */
  function arcShare(): number {
    const [dash] = (arc().getAttribute('stroke-dasharray') ?? '').split(/[ ,]+/).map(Number);
    return dash / CIRCUMFERENCE;
  }

  // @scenario FBK-012.S1
  it('FBK-012.S1: defaults to role status and aria-label "Loading"', () => {
    const bare = TestBed.createComponent(BareHostComponent);
    bare.detectChanges();
    expect(svg(bare).getAttribute('role')).toBe('status');
    expect(svg(bare).getAttribute('aria-label')).toBe('Loading');
  });

  // @scenario FBK-012.S2
  it('FBK-012.S2: applies strokeWidth to its circles', () => {
    host.strokeWidth.set('8');
    render();
    const circles = [...svg().querySelectorAll('circle')];
    expect(circles.length).toBeGreaterThan(0);
    expect(circles.every((c) => c.getAttribute('stroke-width') === '8')).toBe(true);
  });

  // @scenario FBK-012.S3
  it('FBK-012.S3: a value makes a still progressbar whose arc covers that share', () => {
    host.value.set(75);
    render();
    expect(svg().getAttribute('role')).toBe('progressbar');
    expect(svg().getAttribute('aria-valuenow')).toBe('75');
    expect(svg().getAttribute('aria-valuemin')).toBe('0');
    expect(svg().getAttribute('aria-valuemax')).toBe('100');
    expect(arcShare()).toBeCloseTo(0.75, 3);
    expect(svg().getAttribute('class')).not.toContain('animate-spin');
  });

  // @scenario FBK-012.S4
  it('FBK-012.S4: clamps the value to min and max', () => {
    host.max.set(200);
    host.value.set(250);
    render();
    expect(svg().getAttribute('aria-valuenow')).toBe('200');
    expect(svg().getAttribute('aria-valuemax')).toBe('200');
    expect(arcShare()).toBeCloseTo(1, 3);
  });

  // @scenario FBK-012.S5
  it('FBK-012.S5: showValue shows the value in the center only when determinate', () => {
    host.showValue.set(true);
    render();
    expect(svg().querySelector('text')).toBeNull();
    expect(svg().textContent?.trim()).toBe('');

    host.value.set(40);
    render();
    const text = svg().querySelector('text') as SVGTextElement;
    expect(text.textContent?.trim()).toBe('40%');
    expect(text.getAttribute('x')).toBe('25');
    expect(text.getAttribute('y')).toBe('25');
    expect(text.getAttribute('text-anchor')).toBe('middle');
  });

  // @scenario FBK-012.S6
  it('FBK-012.S6: animationDuration sets the spin duration and fill the background', () => {
    host.duration.set('0.5s');
    host.fill.set('#f1f5f9');
    render();
    expect(svg().style.getPropertyValue('--med-progress-spinner-duration')).toBe('0.5s');
    expect(svg().getAttribute('class')).toContain('[animation-duration:var(--med-progress-spinner-duration,1s)]');
    const filled = [...svg().querySelectorAll('circle')].filter((c) => c.getAttribute('fill') === '#f1f5f9');
    expect(filled).toHaveLength(1);
    expect(filled[0].getAttribute('class') ?? '').not.toContain('opacity');
  });

  // @scenario FBK-012.S7
  it('FBK-012.S7: ariaLabelledBy replaces aria-label', () => {
    host.labelledBy.set('loading-text');
    render();
    expect(svg().getAttribute('aria-labelledby')).toBe('loading-text');
    expect(svg().hasAttribute('aria-label')).toBe(false);
  });

  // @scenario FBK-012.S8
  it('FBK-012.S8: spins three times slower under reduced motion', () => {
    expect(svg().getAttribute('class')).toContain(
      'motion-reduce:[animation-duration:calc(var(--med-progress-spinner-duration,1s)*3)]',
    );
  });

  it('treats value 0 as determinate with an empty arc', () => {
    host.value.set(0);
    render();
    expect(svg().getAttribute('role')).toBe('progressbar');
    expect(svg().getAttribute('aria-valuenow')).toBe('0');
    expect(arcShare()).toBeCloseTo(0, 3);
  });

  it('draws a full arc when max equals min', () => {
    host.min.set(50);
    host.max.set(50);
    host.value.set(50);
    render();
    expect(arcShare()).toBeCloseTo(1, 3);
  });

  it('keeps two circles when fill is unset', () => {
    expect(svg().querySelectorAll('circle')).toHaveLength(2);
  });
});
