import { Component, signal, ChangeDetectionStrategy } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ImageCompareComponent } from './image-compare.component';

// Leaves position, tabindex, ariaLabelledby, valueText and the alts unbound, so defaults apply.
@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [ImageCompareComponent],
  template: `<med-image-compare class="plain" beforeSrc="/before.jpg" afterSrc="/after.jpg" />`,
})
class PlainHostComponent {}

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [ImageCompareComponent],
  template: `
    <med-image-compare
      class="bound"
      beforeSrc="/before.jpg"
      afterSrc="/after.jpg"
      [(position)]="position"
      [disabled]="disabled()"
      beforeAlt="Empty room"
      afterAlt="Furnished room"
    />
  `,
})
class BoundHostComponent {
  position = 50;
  readonly disabled = signal(false);
}

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [ImageCompareComponent],
  template: `
    <med-image-compare class="named">
      <ng-template #before><span class="before-content">Before</span></ng-template>
      <ng-template #after><span class="after-content">After</span></ng-template>
    </med-image-compare>
    <med-image-compare class="sided">
      <ng-template #left><span class="left-content">Left</span></ng-template>
      <ng-template #right><span class="right-content">Right</span></ng-template>
    </med-image-compare>
  `,
})
class TemplateHostComponent {}

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [ImageCompareComponent],
  template: `
    <med-image-compare
      class="custom"
      beforeSrc="/before.jpg"
      afterSrc="/after.jpg"
      ariaLabelledby="caption"
      tabindex="3"
      handleClass="size-10"
      valueText="{value}% before"
      [disabled]="disabled()"
    />
    <med-image-compare class="plain" beforeSrc="/before.jpg" afterSrc="/after.jpg" />
  `,
})
class HandleInputsHostComponent {
  readonly disabled = signal(false);
}

type AnyFixture = ComponentFixture<unknown>;

function render<T>(type: new () => T): ComponentFixture<T> {
  const fixture = TestBed.createComponent(type);
  fixture.detectChanges();
  return fixture;
}

function host(fixture: AnyFixture, selector = 'med-image-compare'): HTMLElement {
  return (fixture.nativeElement as HTMLElement).querySelector<HTMLElement>(selector)!;
}

function handle(root: HTMLElement): HTMLElement {
  return root.querySelector<HTMLElement>('[role="slider"]')!;
}

function stubRect(root: HTMLElement, width = 200): void {
  jest.spyOn(root, 'getBoundingClientRect').mockReturnValue({
    left: 0,
    width,
    right: width,
    top: 0,
    bottom: 100,
    height: 100,
    x: 0,
    y: 0,
    toJSON: () => ({}),
  });
}

function pointer(type: string, clientX: number): PointerEvent {
  return Object.assign(new Event(type, { bubbles: true, cancelable: true }), {
    clientX,
    pointerId: 1,
  }) as PointerEvent;
}

function key(fixture: AnyFixture, el: HTMLElement, name: string): void {
  el.dispatchEvent(new KeyboardEvent('keydown', { key: name, bubbles: true, cancelable: true }));
  fixture.detectChanges();
}

describe('Image compare parity', () => {
  // @scenario CNT-021.S1
  it('CNT-021.S1: with no position the handle reports 50', () => {
    const fixture = render(PlainHostComponent);
    expect(handle(host(fixture)).getAttribute('aria-valuenow')).toBe('50');
  });

  // @scenario CNT-021.S2
  it('CNT-021.S2: End on the focused handle sets the position to 100', () => {
    const fixture = render(BoundHostComponent);
    const slider = handle(host(fixture));
    slider.focus();
    expect(document.activeElement).toBe(slider);
    key(fixture, slider, 'End');
    expect(fixture.componentInstance.position).toBe(100);
  });

  // @scenario CNT-021.S3
  it('CNT-021.S3: a drag past the edge keeps the position within 0 to 100', () => {
    const fixture = render(BoundHostComponent);
    const root = host(fixture);
    stubRect(root);
    root.dispatchEvent(pointer('pointerdown', 100));
    root.dispatchEvent(pointer('pointermove', 500));
    fixture.detectChanges();
    expect(fixture.componentInstance.position).toBe(100);
    root.dispatchEvent(pointer('pointermove', -300));
    fixture.detectChanges();
    expect(fixture.componentInstance.position).toBe(0);
  });

  // @scenario CNT-021.S4
  it('CNT-021.S4: a disabled compare ignores clicks and keys', () => {
    const fixture = render(BoundHostComponent);
    fixture.componentInstance.disabled.set(true);
    fixture.detectChanges();
    const root = host(fixture);
    stubRect(root);
    root.dispatchEvent(pointer('pointerdown', 150));
    key(fixture, handle(root), 'End');
    expect(fixture.componentInstance.position).toBe(50);
  });

  // @scenario CNT-021.S5
  it('CNT-021.S5: the handle has the typed focus ring and the host leaves vertical scrolling', () => {
    const fixture = render(PlainHostComponent);
    const root = host(fixture);
    const classes = Array.from(handle(root).classList);
    expect(classes).toContain('focus-visible:ring-(length:--focus-ring-width)');
    expect(classes.some((c) => c.includes('ring-offset'))).toBe(false);
    expect(root.classList).toContain('touch-pan-y');
    expect(root.classList).not.toContain('touch-none');
  });

  // @scenario CNT-021.S6
  it('CNT-021.S6: pointer down focuses the handle unless disabled', () => {
    const fixture = render(BoundHostComponent);
    const root = host(fixture);
    stubRect(root);
    root.dispatchEvent(pointer('pointerdown', 50));
    root.dispatchEvent(pointer('pointerup', 50));
    fixture.detectChanges();
    expect(document.activeElement).toBe(handle(root));

    const disabled = render(BoundHostComponent);
    disabled.componentInstance.disabled.set(true);
    disabled.detectChanges();
    const disabledRoot = host(disabled);
    stubRect(disabledRoot);
    disabledRoot.dispatchEvent(pointer('pointerdown', 50));
    disabled.detectChanges();
    expect(document.activeElement).not.toBe(handle(disabledRoot));
  });

  // @scenario CNT-021.S7
  it('CNT-021.S7: the handle is described by the before and after alts when present', () => {
    const fixture = render(BoundHostComponent);
    const slider = handle(host(fixture));
    const id = slider.getAttribute('aria-describedby');
    expect(id).toBeTruthy();
    expect(document.getElementById(id!)!.textContent!.trim()).toBe(
      'Before: Empty room. After: Furnished room.',
    );

    const plain = render(PlainHostComponent);
    expect(handle(host(plain)).hasAttribute('aria-describedby')).toBe(false);
  });

  // @scenario CNT-021.S8
  it('CNT-021.S8: #before/#after and #left/#right templates replace the images', () => {
    const fixture = render(TemplateHostComponent);
    for (const [selector, before, after] of [
      ['.named', '.before-content', '.after-content'],
      ['.sided', '.left-content', '.right-content'],
    ]) {
      const root = host(fixture, selector);
      expect(root.querySelector('img')).toBeNull();
      const beforeEl = root.querySelector<HTMLElement>(before)!;
      const afterEl = root.querySelector<HTMLElement>(after)!;
      expect(beforeEl).not.toBeNull();
      expect(afterEl).not.toBeNull();
      const clipped = beforeEl.closest<HTMLElement>('[style*="clip-path"]');
      expect(clipped).not.toBeNull();
      expect(clipped!.contains(afterEl)).toBe(false);
    }
  });

  // @scenario CNT-021.S9
  it('CNT-021.S9: ariaLabelledby, tabindex, handleClass and valueText apply to the handle', () => {
    const fixture = render(HandleInputsHostComponent);
    const custom = host(fixture, '.custom');
    const slider = handle(custom);
    expect(slider.getAttribute('aria-labelledby')).toBe('caption');
    expect(slider.tabIndex).toBe(3);
    expect(slider.classList).toContain('size-10');
    expect(slider.classList).not.toContain('size-8');
    expect(slider.getAttribute('aria-valuetext')).toBe('50% before');

    const plainSlider = handle(host(fixture, '.plain'));
    expect(plainSlider.tabIndex).toBe(0);
    expect(plainSlider.hasAttribute('aria-labelledby')).toBe(false);
    expect(plainSlider.hasAttribute('aria-valuetext')).toBe(false);

    expect(custom.hasAttribute('tabindex')).toBe(false);
    expect(host(fixture, '.plain').hasAttribute('tabindex')).toBe(false);

    fixture.componentInstance.disabled.set(true);
    fixture.detectChanges();
    expect(slider.tabIndex).toBe(-1);
  });

  // @scenario CNT-021.S10
  it('CNT-021.S10: PageUp and PageDown move by 10 steps, clamped', () => {
    const fixture = render(BoundHostComponent);
    const slider = handle(host(fixture));
    slider.focus();
    expect(document.activeElement).toBe(slider);
    expect(fixture.componentInstance.position).toBe(50);
    key(fixture, slider, 'PageUp');
    expect(fixture.componentInstance.position).toBe(60);
    key(fixture, slider, 'PageDown');
    key(fixture, slider, 'PageDown');
    expect(fixture.componentInstance.position).toBe(40);
    for (let i = 0; i < 6; i++) {
      key(fixture, slider, 'PageUp');
    }
    expect(fixture.componentInstance.position).toBe(100);
  });
});
