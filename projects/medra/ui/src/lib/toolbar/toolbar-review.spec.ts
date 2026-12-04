import { TestBed } from '@angular/core/testing';
import { ToolbarComponent } from './toolbar.component';

describe('Toolbar review cases', () => {
  it('an empty ariaLabelledBy renders no aria-labelledby and keeps the aria-label', () => {
    const fixture = TestBed.createComponent(ToolbarComponent);
    fixture.componentRef.setInput('ariaLabel', 'Actions');
    fixture.componentRef.setInput('ariaLabelledBy', '');
    fixture.detectChanges();
    const toolbar = (fixture.nativeElement as HTMLElement).querySelector('[role="toolbar"]')!;
    expect(toolbar.hasAttribute('aria-labelledby')).toBe(false);
    expect(toolbar.getAttribute('aria-label')).toBe('Actions');
  });
});
