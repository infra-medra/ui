import { Component, ChangeDetectionStrategy } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { DividerAlign, DividerComponent } from './divider.component';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [DividerComponent],
  template: `<med-divider [orientation]="orientation" [align]="align">OR</med-divider>`,
})
class AlignedHostComponent {
  orientation: 'horizontal' | 'vertical' = 'horizontal';
  align: DividerAlign = 'center';
}

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [DividerComponent],
  template: `<med-divider [orientation]="orientation" [type]="type" [class]="extraClass" />`,
})
class HostComponent {
  orientation: 'horizontal' | 'vertical' = 'horizontal';
  type: 'solid' | 'dashed' | 'dotted' = 'solid';
  extraClass = '';
}

describe('DividerComponent', () => {
  function createHost(overrides: Partial<HostComponent> = {}) {
    const fixture = TestBed.createComponent(HostComponent);
    Object.assign(fixture.componentInstance, overrides);
    fixture.detectChanges();
    const divider = fixture.nativeElement.querySelector('med-divider') as HTMLElement;
    return { divider, line: divider.querySelector('[data-segment="leading"]') as HTMLElement };
  }

  it('is a horizontal full-width line by default', () => {
    const { divider, line } = createHost();
    expect(divider.className).toContain('w-full');
    expect(line.className).toContain('h-px');
    expect(divider.getAttribute('aria-orientation')).toBe('horizontal');
  });

  it('becomes a vertical full-height line when orientation is vertical', () => {
    const { divider, line } = createHost({ orientation: 'vertical' });
    expect(divider.className).toContain('h-full');
    expect(line.className).toContain('w-px');
    expect(divider.getAttribute('aria-orientation')).toBe('vertical');
  });

  it('has role=separator', () => {
    const { divider } = createHost();
    expect(divider.getAttribute('role')).toBe('separator');
  });

  it('merges a consumer class override', () => {
    const { divider } = createHost({ extraClass: 'my-4' });
    expect(divider.className).toContain('my-4');
  });

  describe('type', () => {
    it('solid (default) keeps the filled-background line, no border', () => {
      const { line } = createHost();
      expect(line.className).toContain('bg-[var(--med-divider-color,var(--color-surface-200))]');
      expect(line.className).not.toContain('border-t');
      expect(line.className).not.toContain('border-dashed');
    });

    it('dashed switches to a border-based line (horizontal)', () => {
      const { line } = createHost({ type: 'dashed' });
      expect(line.className).toContain('border-t');
      expect(line.className).toContain('border-dashed');
      expect(line.className).not.toContain('bg-[var(');
    });

    it('dotted switches to a border-based line (horizontal)', () => {
      const { line } = createHost({ type: 'dotted' });
      expect(line.className).toContain('border-t');
      expect(line.className).toContain('border-dotted');
    });

    it('dashed uses border-l for a vertical divider, not border-t', () => {
      const { line } = createHost({ type: 'dashed', orientation: 'vertical' });
      expect(line.className).toContain('border-l');
      expect(line.className).toContain('border-dashed');
      expect(line.className).not.toContain('border-t');
    });
  });

  // @scenario UI-006.S1
  describe('align (Wave 2)', () => {
    function createAligned(align: DividerAlign, orientation: 'horizontal' | 'vertical' = 'horizontal') {
      const fixture = TestBed.createComponent(AlignedHostComponent);
      fixture.componentInstance.align = align;
      fixture.componentInstance.orientation = orientation;
      fixture.detectChanges();
      return fixture.nativeElement.querySelector('med-divider') as HTMLElement;
    }

    it('projects inline content and aligns start/center/end', () => {
      const segments = (el: HTMLElement) => [
        el.querySelector('[data-segment="leading"]')!.className,
        el.querySelector('[data-segment="trailing"]')!.className,
      ];
      const start = createAligned('start');
      expect(start.textContent?.trim()).toBe('OR');
      expect(segments(start)[0]).toContain('flex-none');
      expect(segments(start)[1]).toContain('flex-1');

      const center = createAligned('center');
      expect(segments(center)[0]).toContain('flex-1');
      expect(segments(center)[1]).toContain('flex-1');

      const end = createAligned('end');
      expect(segments(end)[0]).toContain('flex-1');
      expect(segments(end)[1]).toContain('flex-none');
    });

    it('supports vertical alignment with start/center/end', () => {
      const endVertical = createAligned('end', 'vertical');
      expect(endVertical.className).toContain('flex-col');
      const trailing = endVertical.querySelector('[data-segment="trailing"]')!.className;
      expect(trailing).toContain('flex-none');
      expect(trailing).toContain('h-4');
    });
  });
});
