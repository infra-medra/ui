import { Component, ChangeDetectionStrategy } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CardComponent } from './card.component';
import {
  CardFooterDirective,
  CardHeaderDirective,
  CardSubtitleDirective,
  CardTitleDirective,
} from './card.directives';

const SLOT_IMPORTS = [
  CardComponent,
  CardHeaderDirective,
  CardFooterDirective,
  CardTitleDirective,
  CardSubtitleDirective,
];

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: SLOT_IMPORTS,
  template: `<med-card><p class="body-marker">Body text</p></med-card>`,
})
class BodyOnlyHostComponent {}

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: SLOT_IMPORTS,
  template: `
    <med-card>
      <div medCardHeader class="header-marker">Banner</div>
      <p class="body-marker">Body text</p>
      <div medCardFooter class="footer-marker">Actions</div>
    </med-card>
  `,
})
class AllRegionsHostComponent {}

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: SLOT_IMPORTS,
  template: `
    <med-card title="Plain title">
      <span medCardTitle class="title-marker">Rich <b>title</b></span>
    </med-card>
  `,
})
class RichTitleHostComponent {}

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: SLOT_IMPORTS,
  template: `
    <med-card headerClass="relative" bodyClass="pt-12" footerClass="py-4">
      <div medCardHeader class="header-marker">Banner</div>
      <p class="body-marker">Body text</p>
      <div medCardFooter class="footer-marker">Actions</div>
    </med-card>
  `,
})
class RegionClassesHostComponent {}

function render<T>(host: new () => T): ComponentFixture<T> {
  const fixture = TestBed.createComponent(host);
  fixture.detectChanges();
  return fixture;
}

/** The card's outer surface: the first element inside `med-card`. */
function surface(fixture: ComponentFixture<unknown>): HTMLElement {
  return (fixture.nativeElement as HTMLElement).querySelector<HTMLElement>('med-card > div')!;
}

function regions(fixture: ComponentFixture<unknown>): HTMLElement[] {
  return Array.from(surface(fixture).children) as HTMLElement[];
}

function headings(root: HTMLElement): HTMLElement[] {
  return Array.from(root.querySelectorAll<HTMLElement>('h1, h2, h3, h4, h5, h6'));
}

describe('Card regions', () => {
  // @scenario CNT-001.S1
  it('CNT-001.S1: renders the title as an h3 by default and the subtitle as a paragraph', () => {
    const fixture = TestBed.createComponent(CardComponent);
    fixture.componentRef.setInput('title', 'Hello');
    fixture.componentRef.setInput('subtitle', 'World');
    fixture.detectChanges();
    const root = fixture.nativeElement as HTMLElement;

    const all = headings(root);
    expect(all).toHaveLength(1);
    expect(all[0].tagName).toBe('H3');
    expect(all[0].textContent?.trim()).toBe('Hello');
    expect(root.querySelector('p')?.textContent?.trim()).toBe('World');
  });

  // @scenario CNT-001.S2
  it('CNT-001.S2: without title and subtitle, renders no heading and no subtitle paragraph', () => {
    const fixture = TestBed.createComponent(CardComponent);
    fixture.detectChanges();
    const root = fixture.nativeElement as HTMLElement;
    expect(headings(root)).toHaveLength(0);
    expect(root.querySelector('p')).toBeNull();
  });

  // @scenario CNT-001.S3
  it('CNT-001.S3: renders header and footer regions only when their content is projected', () => {
    const bodyOnly = render(BodyOnlyHostComponent);
    const only = regions(bodyOnly);
    expect(only).toHaveLength(1);
    expect(only[0].querySelector('.body-marker')).not.toBeNull();
    expect((bodyOnly.nativeElement as HTMLElement).querySelector('.border-t')).toBeNull();

    const full = render(AllRegionsHostComponent);
    const [header, body, footer] = regions(full);
    expect(regions(full)).toHaveLength(3);
    expect(header.querySelector('.header-marker')).not.toBeNull();
    expect(header.classList.contains('p-4')).toBe(false);
    expect(body.querySelector('.body-marker')).not.toBeNull();
    expect(footer.querySelector('.footer-marker')).not.toBeNull();
    expect(footer.classList.contains('border-t')).toBe(true);
    expect(footer.classList.contains('px-4')).toBe(true);
    expect(footer.classList.contains('py-3')).toBe(true);
  });

  // @scenario CNT-001.S4
  it('CNT-001.S4: a projected medCardTitle replaces the plain title heading', () => {
    const fixture = render(RichTitleHostComponent);
    const root = fixture.nativeElement as HTMLElement;
    expect(root.querySelector('.title-marker')).not.toBeNull();
    expect(headings(root)).toHaveLength(0);
    expect(root.textContent).not.toContain('Plain title');
  });

  // @scenario CNT-001.S5
  it('CNT-001.S5: merges headerClass, bodyClass and footerClass into their regions', () => {
    const fixture = render(RegionClassesHostComponent);
    const [header, body, footer] = regions(fixture);

    expect(header.classList.contains('relative')).toBe(true);

    expect(body.classList.contains('pt-12')).toBe(true);
    // The default all-round padding stays, so only the top padding changes.
    expect(body.classList.contains('p-4')).toBe(true);

    expect(footer.classList.contains('py-4')).toBe(true);
    expect(footer.classList.contains('py-3')).toBe(false);
    expect(footer.classList.contains('px-4')).toBe(true);
    expect(footer.classList.contains('border-t')).toBe(true);
  });

  // @scenario CNT-001.S6
  it('CNT-001.S6: titleLevel sets the heading level of the title', () => {
    const fixture = TestBed.createComponent(CardComponent);
    fixture.componentRef.setInput('title', 'Hello');
    fixture.componentRef.setInput('titleLevel', 2);
    fixture.detectChanges();
    const root = fixture.nativeElement as HTMLElement;
    expect(headings(root).map((h) => h.tagName)).toEqual(['H2']);
    expect(headings(root)[0].textContent?.trim()).toBe('Hello');

    fixture.componentRef.setInput('titleLevel', 5);
    fixture.detectChanges();
    expect(headings(root).map((h) => h.tagName)).toEqual(['H5']);
    expect(headings(root)[0].textContent?.trim()).toBe('Hello');
  });
});
