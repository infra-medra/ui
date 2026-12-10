import { Component, signal, ChangeDetectionStrategy } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProgressSpinnerComponent } from './progress-spinner.component';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [ProgressSpinnerComponent],
  template: `<med-progress-spinner [value]="value()" showValue />`,
})
class HostComponent {
  readonly value = signal<number | null>(null);
}

describe('ProgressSpinner rendering', () => {
  let fixture: ComponentFixture<HostComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [HostComponent] });
    fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
  });

  function arc(): SVGCircleElement {
    const circles = fixture.nativeElement.querySelectorAll('svg circle');
    return circles[circles.length - 1] as SVGCircleElement;
  }

  function setValue(value: number | null): void {
    fixture.componentInstance.value.set(value);
    fixture.detectChanges();
    TestBed.tick();
  }

  it('keeps round caps on the indeterminate ring', () => {
    expect(arc().getAttribute('stroke-linecap')).toBe('round');
  });

  it('uses butt caps on a determinate arc, so 0 paints nothing and the arc only closes at 100', () => {
    setValue(0);
    expect(arc().getAttribute('stroke-linecap')).toBe('butt');
    setValue(96);
    expect(arc().getAttribute('stroke-linecap')).toBe('butt');
  });

  it('draws the centered value in a neutral color, not the severity color', () => {
    setValue(40);
    const text = fixture.nativeElement.querySelector('svg text') as SVGTextElement;
    const classes = (text.getAttribute('class') ?? '').split(/\s+/);
    expect(classes).toContain('fill-surface-900');
    expect(classes).toContain('dark:fill-surface-0');
    expect(text.getAttribute('fill')).not.toBe('currentColor');
  });
});
