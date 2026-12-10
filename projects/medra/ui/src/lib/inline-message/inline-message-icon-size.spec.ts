import { Component, ChangeDetectionStrategy } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { IconComponent } from '../icon/icon.component';
import { InlineMessageComponent } from './inline-message.component';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [InlineMessageComponent],
  template: `
    <med-inline-message id="override" severity="danger" icon="pencil">Edited</med-inline-message>
    <med-inline-message id="null-icon" severity="warn" [icon]="null">Fallback</med-inline-message>
    <med-inline-message id="template" severity="info">
      <ng-template #icon><span class="custom-icon">JD</span></ng-template>
      With template
    </med-inline-message>
    <med-inline-message id="template-wins" severity="info" icon="pencil">
      <ng-template #icon><span class="custom-icon">AB</span></ng-template>
      Template wins
    </med-inline-message>
    <med-inline-message id="default-size">Default</med-inline-message>
    <med-inline-message id="small" size="sm">Small</med-inline-message>
    <med-inline-message id="large" size="lg">Large</med-inline-message>
  `,
})
class HostComponent {}

describe('InlineMessage icon, sizes and wrapping', () => {
  let fixture: ComponentFixture<HostComponent>;
  let root: HTMLElement;

  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [HostComponent] });
    jest.spyOn(console, 'warn').mockImplementation(() => undefined);
    fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    root = fixture.nativeElement;
  });

  afterEach(() => jest.restoreAllMocks());

  function host(id: string): HTMLElement {
    return root.querySelector(`#${id}`) as HTMLElement;
  }

  function wrapper(id: string): HTMLElement {
    return host(id).querySelector(':scope > span') as HTMLElement;
  }

  function iconOf(id: string): IconComponent | undefined {
    const el = fixture.debugElement.query(By.css(`#${id}`));
    return el.query(By.directive(IconComponent))?.componentInstance as IconComponent | undefined;
  }

  // @scenario FBK-003.S4
  it('FBK-003.S4: icon replaces the severity icon and keeps the severity text color', () => {
    expect(iconOf('override')?.name()).toBe('pencil');
    expect(wrapper('override').className).toContain('text-danger-700');
  });

  // @scenario FBK-003.S5
  it('FBK-003.S5: an #icon template replaces the icon element', () => {
    expect(host('template').querySelector('.custom-icon')?.textContent).toBe('JD');
    expect(iconOf('template')).toBeUndefined();
  });

  // @scenario FBK-003.S6
  it('FBK-003.S6: size sets the text and icon size', () => {
    expect(wrapper('default-size').className).toContain('text-sm');
    expect(iconOf('default-size')?.class()).toContain('size-4');
    expect(wrapper('small').className).toContain('text-xs');
    expect(iconOf('small')?.class()).toContain('size-3.5');
    expect(wrapper('large').className).toContain('text-base');
    expect(iconOf('large')?.class()).toContain('size-5');
  });

  // @scenario FBK-003.S7
  it('FBK-003.S7: the text is not truncated to one line', () => {
    const text = [...wrapper('default-size').querySelectorAll(':scope > span')].pop() as HTMLElement;
    expect(text.textContent?.trim()).toBe('Default');
    expect(text.classList).not.toContain('truncate');
    expect(text.classList).not.toContain('whitespace-nowrap');
  });

  it('falls back to the severity icon when icon is null', () => {
    expect(iconOf('null-icon')?.name()).toBe('fa-solid fa-triangle-exclamation');
  });

  it('prefers the #icon template over the icon input', () => {
    expect(host('template-wins').querySelector('.custom-icon')?.textContent).toBe('AB');
    expect(iconOf('template-wins')).toBeUndefined();
  });

});
