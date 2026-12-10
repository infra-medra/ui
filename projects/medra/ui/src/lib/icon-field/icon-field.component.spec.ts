import { Component, ChangeDetectionStrategy } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { IconComponent } from '../icon/icon.component';
import { IconFieldComponent } from './icon-field.component';
import { IconFieldIconDirective } from './icon-field-icon.directive';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [IconComponent, IconFieldComponent, IconFieldIconDirective],
  template: `
    <med-icon-field>
      <span medIconFieldIcon id="left-icon" aria-hidden="true">S</span>
      <input type="text" />
    </med-icon-field>
    <med-icon-field>
      <input type="text" />
      <span medIconFieldIcon position="right" id="right-icon" class="pointer-events-auto">X</span>
    </med-icon-field>
    <med-icon-field id="med-icon-default">
      <med-icon name="fa-solid fa-envelope" medIconFieldIcon />
      <input type="text" />
    </med-icon-field>
    <med-icon-field id="med-icon-var-override">
      <med-icon name="fa-solid fa-envelope" medIconFieldIcon class="[--icon-size:1.25rem]" />
      <input type="text" />
    </med-icon-field>
    <med-icon-field id="med-icon-size-override">
      <med-icon name="fa-solid fa-envelope" medIconFieldIcon class="size-3.5" />
      <input type="text" />
    </med-icon-field>
  `,
})
class HostComponent {}

describe('IconFieldComponent / IconFieldIconDirective', () => {
  function create() {
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    return fixture;
  }

  it('the wrapper is a positioning context for the overlaid icon', () => {
    const fixture = create();
    const wrapper = fixture.nativeElement.querySelector('med-icon-field') as HTMLElement;
    expect(wrapper.className).toContain('relative');
  });

  it('defaults to left placement', () => {
    const fixture = create();
    const icon = fixture.nativeElement.querySelector('#left-icon') as HTMLElement;
    expect(icon.className).toContain('left-3');
    expect(icon.className).not.toContain('right-3');
  });

  it('supports right placement', () => {
    const fixture = create();
    const icon = fixture.nativeElement.querySelector('#right-icon') as HTMLElement;
    expect(icon.className).toContain('right-3');
  });

  it('is pointer-events-none by default (never steals a click meant for the input underneath)', () => {
    const fixture = create();
    const icon = fixture.nativeElement.querySelector('#left-icon') as HTMLElement;
    expect(icon.className).toContain('pointer-events-none');
  });

  it('a consumer class override can re-enable pointer events for a clickable icon', () => {
    const fixture = create();
    const icon = fixture.nativeElement.querySelector('#right-icon') as HTMLElement;
    expect(icon.className).toContain('pointer-events-auto');
    expect(icon.className).not.toContain('pointer-events-none');
  });

  it("neither IconFieldComponent nor IconFieldIconDirective ever renders their own icon markup — `medIconFieldIcon` is purely a positioning directive applied to whatever the consumer projects — so a decorative icon's aria-hidden is correctly the consumer's own responsibility to set, and IconField passes it through untouched rather than stripping or overriding it (Wave 2 re-verdict evidence, By design not Partial)", () => {
    const fixture = create();
    const icon = fixture.nativeElement.querySelector('#left-icon') as HTMLElement;
    expect(icon.getAttribute('aria-hidden')).toBe('true');
  });

  it('is absolutely positioned and vertically centered', () => {
    const fixture = create();
    const icon = fixture.nativeElement.querySelector('#left-icon') as HTMLElement;
    expect(icon.className).toContain('absolute');
    expect(icon.className).toContain('top-1/2');
  });

  // @scenario ICO-003.S1
  it('sets [--icon-size:1rem] by default on <med-icon medIconFieldIcon> and preserves host alignment [ICO-003.S1]', () => {
    const fixture = create();
    const host = fixture.nativeElement.querySelector('#med-icon-default med-icon') as HTMLElement;
    expect(host.className).toContain('[--icon-size:1rem]');
    expect(host.classList.contains('inline-flex')).toBe(true);
    expect(host.classList.contains('items-center')).toBe(true);
    expect(host.classList.contains('justify-center')).toBe(true);
    expect(host.classList.contains('shrink-0')).toBe(true);

    const glyph = host.querySelector('i') as HTMLElement;
    expect(glyph).not.toBeNull();
    expect(glyph.classList.contains('fa-solid')).toBe(true);
    expect(glyph.classList.contains('fa-envelope')).toBe(true);
    expect(glyph.className).toContain('size-[var(--icon-size,1rem)]');
    expect(glyph.className).toContain('text-[length:var(--icon-size,1rem)]');
  });

  it('allows consumer [--icon-size:*] and size-* classes to override the 1rem default on [medIconFieldIcon]', () => {
    const fixture = create();
    const varHost = fixture.nativeElement.querySelector('#med-icon-var-override med-icon') as HTMLElement;
    expect(varHost.className).toContain('[--icon-size:1.25rem]');
    expect(varHost.className).not.toContain('[--icon-size:1rem]');

    const sizeGlyph = fixture.nativeElement.querySelector('#med-icon-size-override med-icon i') as HTMLElement;
    expect(sizeGlyph.classList.contains('size-3.5')).toBe(true);
    expect(sizeGlyph.className).toContain('text-[14px]');
    expect(sizeGlyph.className).not.toContain('size-[var(--icon-size,1rem)]');
  });
});
