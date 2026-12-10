import { Component, ChangeDetectionStrategy } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ToolbarComponent } from './toolbar.component';
import {
  ToolbarCenterDirective,
  ToolbarEndDirective,
  ToolbarStartDirective,
} from './toolbar.directives';

const SLOT_IMPORTS = [
  ToolbarComponent,
  ToolbarStartDirective,
  ToolbarCenterDirective,
  ToolbarEndDirective,
];

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: SLOT_IMPORTS,
  template: `
    <med-toolbar>
      <span medToolbarStart>Start content</span>
      <span medToolbarCenter>Center content</span>
      <span medToolbarEnd>End content</span>
    </med-toolbar>
  `,
})
class AllSlotsHostComponent {}

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: SLOT_IMPORTS,
  template: `
    <med-toolbar>
      <span medToolbarStart>Only start</span>
    </med-toolbar>
  `,
})
class StartOnlyHostComponent {}

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: SLOT_IMPORTS,
  template: `
    <med-toolbar>
      <span medToolbarStart>Start content</span>
      <span medToolbarEnd>End content</span>
    </med-toolbar>
  `,
})
class NoCenterHostComponent {}

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: SLOT_IMPORTS,
  template: `
    <med-toolbar
      class="custom-toolbar"
      startClass="gap-6"
      centerClass="font-semibold"
      endClass="gap-1"
    >
      <span medToolbarStart>Start content</span>
      <span medToolbarCenter>Center content</span>
      <span medToolbarEnd>End content</span>
    </med-toolbar>
  `,
})
class RegionClassesHostComponent {}

function render<T>(host: new () => T): ComponentFixture<T> {
  const fixture = TestBed.createComponent(host);
  fixture.detectChanges();
  return fixture;
}

function toolbar(fixture: ComponentFixture<unknown>): HTMLElement {
  return (fixture.nativeElement as HTMLElement).querySelector<HTMLElement>('[role="toolbar"]')!;
}

function regions(fixture: ComponentFixture<unknown>): HTMLElement[] {
  return Array.from(toolbar(fixture).children) as HTMLElement[];
}

describe('Toolbar regions', () => {
  // @scenario BTN-013.S1
  it('BTN-013.S1: renders three regions holding the start, centre and end content in that order', () => {
    const fixture = render(AllSlotsHostComponent);
    const [start, center, end] = regions(fixture);
    expect(regions(fixture)).toHaveLength(3);
    expect(start.textContent?.trim()).toBe('Start content');
    expect(center.textContent?.trim()).toBe('Center content');
    expect(end.textContent?.trim()).toBe('End content');
    expect(center.classList.contains('justify-center')).toBe(true);
    expect(end.classList.contains('justify-end')).toBe(true);
  });

  // @scenario BTN-013.S2
  it('BTN-013.S2: with only a start slot, renders the start region and an empty end region, without a centre region', () => {
    const fixture = render(StartOnlyHostComponent);
    const all = regions(fixture);
    expect(all).toHaveLength(2);
    expect(all[0].textContent?.trim()).toBe('Only start');
    expect(all[1].textContent?.trim()).toBe('');
    expect(all[1].classList.contains('justify-end')).toBe(true);
    expect(all.some((region) => region.classList.contains('justify-center'))).toBe(false);
  });

  // @scenario BTN-013.S3
  it('BTN-013.S3: without centre content, renders two regions with the end content aligned to the end', () => {
    const fixture = render(NoCenterHostComponent);
    const all = regions(fixture);
    expect(all).toHaveLength(2);
    expect(all[0].textContent?.trim()).toBe('Start content');
    expect(all[1].textContent?.trim()).toBe('End content');
    expect(all[1].classList.contains('justify-end')).toBe(true);
    expect(all.some((region) => region.classList.contains('justify-center'))).toBe(false);
  });

  // @scenario BTN-013.S4
  it('BTN-013.S4: merges the toolbar class and each region class into its element', () => {
    const fixture = render(RegionClassesHostComponent);
    expect(toolbar(fixture).classList.contains('custom-toolbar')).toBe(true);
    const [start, center, end] = regions(fixture);

    expect(start.classList.contains('gap-6')).toBe(true);
    expect(start.classList.contains('gap-2')).toBe(false);
    expect(start.classList.contains('flex-1')).toBe(true);

    expect(center.classList.contains('font-semibold')).toBe(true);
    expect(center.classList.contains('justify-center')).toBe(true);
    expect(center.classList.contains('gap-2')).toBe(true);

    expect(end.classList.contains('gap-1')).toBe(true);
    expect(end.classList.contains('gap-2')).toBe(false);
    expect(end.classList.contains('justify-end')).toBe(true);
  });
});
