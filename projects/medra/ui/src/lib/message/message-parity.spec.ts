import { Component, DebugElement, ChangeDetectionStrategy } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { IconComponent } from '../icon/icon.component';
import { MessageComponent } from './message.component';
import { MessageSeverity, MessageVariant } from './message.styles';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [MessageComponent],
  template: `<med-message
    [severity]="severity"
    [variant]="variant"
    [icon]="icon"
    [closable]="closable"
    [closeIcon]="closeIcon"
    closeLabel="Dismiss notice"
    >Body text</med-message
  >`,
})
class HostComponent {
  severity: MessageSeverity = 'info';
  variant: MessageVariant = 'default';
  icon: string | null = null;
  closable = false;
  closeIcon = 'x-mark';
}

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [MessageComponent],
  template: `<med-message>Plain</med-message>`,
})
class DefaultsHostComponent {}

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [MessageComponent],
  template: `<med-message closable>Closable</med-message>`,
})
class CloseDefaultHostComponent {}

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [MessageComponent],
  template: `
    <med-message id="with-template">
      <ng-template #icon><span data-testid="custom-icon">AV</span></ng-template>
      With template
    </med-message>
    <med-message id="with-element" severity="success">
      <span #icon data-testid="plain-element">Not a template</span>
      With element
    </med-message>
  `,
})
class IconTemplateHostComponent {}

function iconNames(debugElement: DebugElement): string[] {
  return debugElement.queryAll(By.directive(IconComponent)).map((de) => (de.componentInstance as IconComponent).name());
}

function classes(el: Element): string[] {
  return [...el.classList];
}

describe('MessageComponent parity', () => {
  function create(overrides: Partial<HostComponent> = {}) {
    const fixture = TestBed.createComponent(HostComponent);
    Object.assign(fixture.componentInstance, overrides);
    fixture.detectChanges();
    const host = fixture.nativeElement.querySelector('med-message') as HTMLElement;
    const card = host.querySelector(':scope > div') as HTMLElement;
    return { fixture, host, card };
  }

  // @scenario FBK-001.S1
  it('FBK-001.S1: uses the info style and role="status" when severity is unset', () => {
    const fixture = TestBed.createComponent(DefaultsHostComponent);
    fixture.detectChanges();
    const host = fixture.nativeElement.querySelector('med-message') as HTMLElement;
    const card = host.querySelector(':scope > div') as HTMLElement;

    expect(classes(card)).toContain('bg-info-50');
    expect(host.getAttribute('role')).toBe('status');
    expect(iconNames(fixture.debugElement)[0]).toBe('fa-solid fa-circle-info');
  });

  // @scenario FBK-001.S2
  it('FBK-001.S2: escalates danger to role="alert" and aria-live="assertive"', () => {
    const { host } = create({ severity: 'danger' });

    expect(host.getAttribute('role')).toBe('alert');
    expect(host.getAttribute('aria-live')).toBe('assertive');
  });

  // @scenario FBK-001.S3
  it('FBK-001.S3: replaces the severity icon with a custom icon', () => {
    const { fixture } = create({ severity: 'warn', icon: 'star' });

    expect(iconNames(fixture.debugElement)).toEqual(['star']);
  });

  // @scenario FBK-001.S4
  it('FBK-001.S4: gives secondary and contrast their own card style and icon, as polite status regions', () => {
    const secondary = create({ severity: 'secondary' });
    const contrast = create({ severity: 'contrast' });

    expect(classes(secondary.card)).toContain('bg-surface-100');
    expect(classes(contrast.card)).toContain('bg-surface-900');
    expect(iconNames(secondary.fixture.debugElement)[0]).toBe('fa-solid fa-comment-dots');
    expect(iconNames(contrast.fixture.debugElement)[0]).toBe('fa-solid fa-bullhorn');
    for (const { host } of [secondary, contrast]) {
      expect(host.getAttribute('role')).toBe('status');
      expect(host.getAttribute('aria-live')).toBe('polite');
    }
  });

  // @scenario FBK-001.S5
  it('FBK-001.S5: outlined has a success border and text color and no background color', () => {
    const { card } = create({ severity: 'success', variant: 'outlined' });
    const list = classes(card);

    expect(list).toContain('border');
    expect(list.some((c) => /^border-success-\d+$/.test(c))).toBe(true);
    expect(list.some((c) => /^text-success-\d+$/.test(c))).toBe(true);
    expect(list.filter((c) => /(^|:)bg-/.test(c) && !c.endsWith('bg-transparent'))).toEqual([]);
  });

  // @scenario FBK-001.S6
  it('FBK-001.S6: simple has danger text with no background, border or padding, and keeps role="alert"', () => {
    const { card, host } = create({ severity: 'danger', variant: 'simple' });
    const list = classes(card);

    expect(list.some((c) => /^text-danger-\d+$/.test(c))).toBe(true);
    expect(list.filter((c) => /(^|:)bg-/.test(c) && !c.endsWith('bg-transparent'))).toEqual([]);
    expect(list.filter((c) => /(^|:)border(-|$)/.test(c))).toEqual([]);
    expect(list).toContain('p-0');
    expect(list).not.toContain('p-4');
    expect(host.getAttribute('role')).toBe('alert');
  });

  // @scenario FBK-001.S7
  it('FBK-001.S7: renders an #icon template instead of the severity icon, and ignores a plain #icon element', () => {
    const fixture = TestBed.createComponent(IconTemplateHostComponent);
    fixture.detectChanges();
    const withTemplate = fixture.debugElement.query(By.css('#with-template'));
    const withElement = fixture.debugElement.query(By.css('#with-element'));

    const customIcon = withTemplate.nativeElement.querySelector('[data-testid="custom-icon"]') as HTMLElement;
    expect(customIcon).not.toBeNull();
    expect(withTemplate.nativeElement.firstElementChild.firstElementChild.contains(customIcon)).toBe(true);
    expect(iconNames(withTemplate)).toEqual([]);

    expect(iconNames(withElement)).toEqual(['fa-solid fa-circle-check']);
    expect(withElement.nativeElement.textContent).toContain('With element');
  });

  // @scenario FBK-002.S6
  it('FBK-002.S6: shows the closeIcon in the close button, still named by closeLabel', () => {
    const { fixture, host } = create({ closable: true, closeIcon: 'trash' });
    const button = host.querySelector('button') as HTMLButtonElement;
    const buttonIcons = fixture.debugElement.query(By.css('button')).queryAll(By.directive(IconComponent));

    expect(buttonIcons.map((de) => (de.componentInstance as IconComponent).name())).toEqual(['trash']);
    expect(button.getAttribute('aria-label')).toBe('Dismiss notice');
  });

  it('keeps the size text size in the simple variant', () => {
    const { card } = create({ severity: 'info', variant: 'simple' });

    expect(classes(card)).toContain('text-sm');
  });

  it('colors the contrast icon with the current text color', () => {
    const { fixture } = create({ severity: 'contrast', variant: 'outlined' });
    const icon = fixture.debugElement.query(By.directive(IconComponent)).nativeElement as HTMLElement;

    expect(classes(icon.querySelector('i')!)).toContain('text-current');
  });

  it('renders fa-solid fa-xmark in the close button when closeIcon is unset', () => {
    const fixture = TestBed.createComponent(CloseDefaultHostComponent);
    fixture.detectChanges();
    const buttonIcons = fixture.debugElement.query(By.css('button')).queryAll(By.directive(IconComponent));

    expect(buttonIcons.map((de) => (de.componentInstance as IconComponent).name())).toEqual(['fa-solid fa-xmark']);
  });
});
