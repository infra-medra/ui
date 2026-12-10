import { Component, signal, ChangeDetectionStrategy } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CardComponent } from './card.component';
import { CardFooterDirective, CardHeaderDirective } from './card.directives';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [CardComponent, CardHeaderDirective, CardFooterDirective],
  template: `
    <med-card class="outer">
      <p>Outer body</p>
      <med-card class="inner">
        <div medCardHeader>Inner banner</div>
        <p>Inner body</p>
        <div medCardFooter>Inner actions</div>
      </med-card>
    </med-card>
  `,
})
class NestedHostComponent {}

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [CardComponent, CardHeaderDirective, CardFooterDirective],
  template: `
    <med-card>
      @if (showSlots()) {
        <div medCardHeader class="header-marker">Banner</div>
      }
      <p>Body</p>
      @if (showSlots()) {
        <div medCardFooter class="footer-marker">Actions</div>
      }
    </med-card>
  `,
})
class ConditionalHostComponent {
  readonly showSlots = signal(true);
}

function surface(card: HTMLElement): HTMLElement {
  return card.firstElementChild as HTMLElement;
}

describe('Card review cases', () => {
  it('a card holding a nested card with header and footer renders no header or footer region of its own', () => {
    const fixture = TestBed.createComponent(NestedHostComponent);
    fixture.detectChanges();
    const root = fixture.nativeElement as HTMLElement;
    const outer = root.querySelector<HTMLElement>('med-card.outer')!;
    const inner = root.querySelector<HTMLElement>('med-card.inner')!;

    const outerRegions = Array.from(surface(outer).children);
    expect(outerRegions).toHaveLength(1);
    expect(surface(outer).querySelectorAll(':scope > .border-t')).toHaveLength(0);

    const innerRegions = Array.from(surface(inner).children) as HTMLElement[];
    expect(innerRegions).toHaveLength(3);
    expect(innerRegions[0].textContent?.trim()).toBe('Inner banner');
    expect(innerRegions[2].classList.contains('border-t')).toBe(true);
  });

  it('detects header and footer content projected inside @if blocks', () => {
    const fixture: ComponentFixture<ConditionalHostComponent> =
      TestBed.createComponent(ConditionalHostComponent);
    fixture.detectChanges();
    const card = (fixture.nativeElement as HTMLElement).querySelector<HTMLElement>('med-card')!;
    let regions = Array.from(surface(card).children) as HTMLElement[];
    expect(regions).toHaveLength(3);
    expect(regions[0].querySelector('.header-marker')).not.toBeNull();
    expect(regions[2].querySelector('.footer-marker')).not.toBeNull();

    fixture.componentInstance.showSlots.set(false);
    fixture.detectChanges();
    regions = Array.from(surface(card).children) as HTMLElement[];
    expect(regions).toHaveLength(1);
  });
});
