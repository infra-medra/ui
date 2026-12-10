import { Component, ChangeDetectionStrategy } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ToolbarComponent } from './toolbar.component';
import { ToolbarStartDirective } from './toolbar.directives';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [ToolbarComponent, ToolbarStartDirective],
  template: `
    <med-toolbar>
      <div medToolbarStart>
        <button type="button">Bold</button>
        <button type="button">Italic</button>
      </div>
    </med-toolbar>
  `,
})
class ButtonsHostComponent {}

function toolbar(fixture: ComponentFixture<unknown>): HTMLElement {
  return (fixture.nativeElement as HTMLElement).querySelector<HTMLElement>('[role="toolbar"]')!;
}

describe('Toolbar semantics', () => {
  // @scenario BTN-014.S1
  it('BTN-014.S1: sets the aria-label from ariaLabel', () => {
    const fixture = TestBed.createComponent(ToolbarComponent);
    fixture.componentRef.setInput('ariaLabel', 'Actions');
    fixture.detectChanges();
    expect(toolbar(fixture).getAttribute('aria-label')).toBe('Actions');
  });

  // @scenario BTN-014.S2
  it('BTN-014.S2: without ariaLabel or ariaLabelledBy, has no aria-label or aria-labelledby', () => {
    const fixture = TestBed.createComponent(ToolbarComponent);
    fixture.detectChanges();
    expect(toolbar(fixture).hasAttribute('aria-label')).toBe(false);
    expect(toolbar(fixture).hasAttribute('aria-labelledby')).toBe(false);
  });

  // @scenario BTN-014.S3
  it('BTN-014.S3: ariaLabelledBy replaces the aria-label', () => {
    const fixture = TestBed.createComponent(ToolbarComponent);
    fixture.componentRef.setInput('ariaLabel', 'Actions');
    fixture.detectChanges();
    expect(toolbar(fixture).getAttribute('aria-label')).toBe('Actions');
    expect(toolbar(fixture).hasAttribute('aria-labelledby')).toBe(false);

    fixture.componentRef.setInput('ariaLabelledBy', 'toolbar-title');
    fixture.detectChanges();
    expect(toolbar(fixture).getAttribute('aria-labelledby')).toBe('toolbar-title');
    expect(toolbar(fixture).hasAttribute('aria-label')).toBe(false);
  });

  // @scenario BTN-014.S4
  it('BTN-014.S4: keeps the normal Tab order, without arrow-key navigation or tabindex', () => {
    const fixture = TestBed.createComponent(ButtonsHostComponent);
    fixture.detectChanges();
    document.body.appendChild(fixture.nativeElement);
    const [first, second] = Array.from(toolbar(fixture).querySelectorAll('button'));

    first.focus();
    expect(document.activeElement).toBe(first);
    first.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true, cancelable: true }),
    );
    fixture.detectChanges();

    expect(document.activeElement).toBe(first);
    expect(first.hasAttribute('tabindex')).toBe(false);
    expect(second.hasAttribute('tabindex')).toBe(false);
    (fixture.nativeElement as HTMLElement).remove();
  });
});
