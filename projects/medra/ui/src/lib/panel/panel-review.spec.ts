import { Component, ChangeDetectionStrategy } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { PanelComponent } from './panel.component';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [PanelComponent],
  template: `
    <med-panel class="outer" header="Outer" toggleable>
      <med-panel class="inner" header="Inner" toggleable>
        <ng-template #toggleIcon let-collapsed>
          <span class="inner-indicator">{{ collapsed ? 'closed' : 'open' }}</span>
        </ng-template>
        <p>Inner body</p>
      </med-panel>
    </med-panel>
  `,
})
class NestedToggleIconHostComponent {}

describe('Panel review cases', () => {
  it('an outer panel keeps its own chevron when a nested panel has a #toggleIcon template', () => {
    const fixture = TestBed.createComponent(NestedToggleIconHostComponent);
    fixture.detectChanges();
    const root = fixture.nativeElement as HTMLElement;
    const outer = root.querySelector<HTMLElement>('med-panel.outer')!;
    const inner = root.querySelector<HTMLElement>('med-panel.inner')!;

    const outerToggle = outer.querySelector<HTMLButtonElement>(
      ':scope > div > div > button[aria-controls]',
    )!;
    expect(outerToggle.querySelector('med-icon')).not.toBeNull();
    expect(outerToggle.querySelector('.inner-indicator')).toBeNull();

    const innerToggle = inner.querySelector<HTMLButtonElement>('button[aria-controls]')!;
    expect(innerToggle.querySelector('.inner-indicator')?.textContent).toBe('open');
  });
});
