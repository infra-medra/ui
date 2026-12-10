import { Component, signal, ChangeDetectionStrategy } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import {
  DividerAlign,
  DividerComponent,
  DividerOrientation,
  DividerType,
} from './divider.component';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [DividerComponent],
  template: `<med-divider />`,
})
class PlainHostComponent {}

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [DividerComponent],
  template: `<med-divider orientation="vertical" />`,
})
class VerticalHostComponent {}

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [DividerComponent],
  template: `<med-divider [align]="align()">OR</med-divider>`,
})
class AlignedHostComponent {
  readonly align = signal<DividerAlign>('start');
}

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [DividerComponent],
  template: `<med-divider>OR</med-divider>`,
})
class ContentHostComponent {}

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [DividerComponent],
  template: `<med-divider [type]="type()" [orientation]="orientation()">OR</med-divider>`,
})
class TypedContentHostComponent {
  readonly type = signal<DividerType>('dashed');
  readonly orientation = signal<DividerOrientation>('horizontal');
}

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [DividerComponent],
  template: `<med-divider class="[--med-divider-color:var(--color-brand-500)]" />`,
})
class ColorHostComponent {}

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [DividerComponent],
  template: `<med-divider contentClass="font-semibold">OR</med-divider>`,
})
class ContentClassHostComponent {}

interface Parts {
  host: HTMLElement;
  leading: HTMLElement;
  content: HTMLElement;
  trailing: HTMLElement;
}

function parts(fixture: ComponentFixture<unknown>): Parts {
  const host = (fixture.nativeElement as HTMLElement).querySelector<HTMLElement>('med-divider')!;
  return {
    host,
    leading: host.querySelector<HTMLElement>('[data-segment="leading"]')!,
    content: host.querySelector<HTMLElement>('[data-content]')!,
    trailing: host.querySelector<HTMLElement>('[data-segment="trailing"]')!,
  };
}

function render<T>(type: new () => T): { fixture: ComponentFixture<T>; p: Parts } {
  const fixture = TestBed.createComponent(type);
  fixture.detectChanges();
  return { fixture, p: parts(fixture) };
}

function classes(el: HTMLElement): string[] {
  return Array.from(el.classList);
}

function grows(el: HTMLElement): boolean {
  return classes(el).includes('flex-1');
}

function pinned(el: HTMLElement, size: 'w-4' | 'h-4'): boolean {
  return classes(el).includes('flex-none') && classes(el).includes(size) && !grows(el);
}

describe('Divider parity', () => {
  // @scenario CNT-009.S1
  it('CNT-009.S1: with no inputs it is one continuous solid horizontal line', () => {
    const { p } = render(PlainHostComponent);
    expect(p.host.getAttribute('role')).toBe('separator');
    expect(p.host.getAttribute('aria-orientation')).toBe('horizontal');
    expect(classes(p.host)).toContain('w-full');
    expect(classes(p.host)).toContain('flex');

    for (const segment of [p.leading, p.trailing]) {
      expect(segment.getAttribute('aria-hidden')).toBe('true');
      expect(grows(segment)).toBe(true);
      expect(classes(segment)).toContain('h-px');
      expect(classes(segment).some((c) => c.startsWith('bg-['))).toBe(true);
      expect(classes(segment).some((c) => c.startsWith('border-t'))).toBe(false);
    }
    expect(p.content.childNodes.length).toBe(0);
    expect(classes(p.content)).toContain('empty:hidden');
    // The spacing lives on the wrapper, so the two segments touch when it is hidden.
    expect(classes(p.host).some((c) => c.startsWith('gap-'))).toBe(false);
    // Next to an empty wrapper the trailing segment is hidden and the leading one spans the line.
    expect(classes(p.trailing)).toContain('[[data-content]:empty+&]:hidden');
    expect(classes(p.leading)).toContain('[&:has(+[data-content]:empty)]:flex-1');
  });

  // @scenario CNT-009.S2
  it('CNT-009.S2: vertical is a full-height column of vertical segments', () => {
    const { p } = render(VerticalHostComponent);
    expect(p.host.getAttribute('aria-orientation')).toBe('vertical');
    expect(classes(p.host)).toContain('h-full');
    expect(classes(p.host)).toContain('flex-col');
    for (const segment of [p.leading, p.trailing]) {
      expect(classes(segment)).toContain('w-px');
      expect(classes(segment)).not.toContain('h-px');
    }
  });

  // @scenario CNT-009.S3
  it('CNT-009.S3: align pins the leading or trailing segment around the content', () => {
    const { fixture, p } = render(AlignedHostComponent);
    expect(p.content.textContent?.trim()).toBe('OR');
    expect(p.leading.nextElementSibling).toBe(p.content);
    expect(p.content.nextElementSibling).toBe(p.trailing);
    expect(pinned(p.leading, 'w-4')).toBe(true);
    expect(grows(p.trailing)).toBe(true);

    fixture.componentInstance.align.set('center');
    fixture.detectChanges();
    expect(grows(p.leading)).toBe(true);
    expect(grows(p.trailing)).toBe(true);

    fixture.componentInstance.align.set('end');
    fixture.detectChanges();
    expect(grows(p.leading)).toBe(true);
    expect(pinned(p.trailing, 'w-4')).toBe(true);
  });

  // @scenario CNT-009.S4
  it('CNT-009.S4: content is centered when align is unset', () => {
    const { p } = render(ContentHostComponent);
    expect(p.content.textContent?.trim()).toBe('OR');
    expect(grows(p.leading)).toBe(true);
    expect(grows(p.trailing)).toBe(true);
  });

  // @scenario CNT-009.S5
  it('CNT-009.S5: type styles both segments when there is content', () => {
    const { fixture, p } = render(TypedContentHostComponent);
    for (const segment of [p.leading, p.trailing]) {
      expect(classes(segment)).toContain('border-t');
      expect(classes(segment)).toContain('border-dashed');
      expect(classes(segment)).not.toContain('h-px');
    }

    fixture.componentInstance.type.set('dotted');
    fixture.componentInstance.orientation.set('vertical');
    fixture.detectChanges();
    for (const segment of [p.leading, p.trailing]) {
      expect(classes(segment)).toContain('border-l');
      expect(classes(segment)).toContain('border-dotted');
      expect(classes(segment)).not.toContain('border-t');
    }
  });

  // @scenario CNT-009.S6
  it('CNT-009.S6: the segments read --med-divider-color with surface fallbacks', () => {
    const { p } = render(ColorHostComponent);
    expect(classes(p.host)).toContain('[--med-divider-color:var(--color-brand-500)]');
    for (const segment of [p.leading, p.trailing]) {
      const list = classes(segment);
      expect(list).toContain('bg-[var(--med-divider-color,var(--color-surface-200))]');
      expect(list).toContain('dark:bg-[var(--med-divider-color,var(--color-surface-700))]');
    }
  });

  // @scenario CNT-009.S7
  it('CNT-009.S7: contentClass is merged into the content wrapper', () => {
    const { p } = render(ContentClassHostComponent);
    expect(classes(p.content)).toContain('font-semibold');
    expect(classes(p.content)).toContain('px-3');
  });
});
