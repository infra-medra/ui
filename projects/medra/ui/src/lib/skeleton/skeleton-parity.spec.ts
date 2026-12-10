import { Component, ChangeDetectionStrategy } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SkeletonComponent } from './skeleton.component';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [SkeletonComponent],
  template: `
    <med-skeleton id="defaults" />
    <med-skeleton id="sized" size="3rem" height="1rem" />
    <med-skeleton id="still" animation="none" />
  `,
})
class HostComponent {}

describe('Skeleton parity', () => {
  let fixture: ComponentFixture<HostComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [HostComponent] });
    fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
  });

  function skeleton(id: string): HTMLElement {
    return fixture.nativeElement.querySelector(`#${id}`) as HTMLElement;
  }

  // @scenario FBK-015.S1
  it('FBK-015.S1: defaults to a 100% by 1rem rectangle with shimmer, hidden from assistive technology', () => {
    const el = skeleton('defaults');
    expect(el.style.width).toBe('100%');
    expect(el.style.height).toBe('1rem');
    expect(el.classList).toContain('rounded-md');
    expect(el.classList).toContain('after:animate-skeleton-wave');
    expect(el.getAttribute('aria-hidden')).toBe('true');
  });

  // @scenario FBK-015.S2
  it('FBK-015.S2: size overrides width and height', () => {
    const el = skeleton('sized');
    expect(el.style.width).toBe('3rem');
    expect(el.style.height).toBe('3rem');
  });

  // @scenario FBK-015.S3
  it('FBK-015.S3: hides the shimmer under reduced motion and keeps the placeholder color', () => {
    const el = skeleton('defaults');
    expect(el.classList).toContain('motion-reduce:after:hidden');
    expect(el.classList).toContain('bg-surface-200');
    expect(el.classList).toContain('dark:bg-surface-700');
    expect([...el.classList].filter((c) => c.startsWith('motion-reduce:') && !c.includes('after:'))).toEqual([]);
  });

  it('adds no reduced-motion class when animation is none', () => {
    expect([...skeleton('still').classList].some((c) => c.startsWith('motion-reduce:'))).toBe(false);
  });
});
