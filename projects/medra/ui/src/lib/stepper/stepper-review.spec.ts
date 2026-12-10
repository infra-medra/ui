import { Component, ChangeDetectionStrategy } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { StepPanelComponent } from './step-panel.component';
import { StepperComponent } from './stepper.component';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [StepperComponent, StepPanelComponent],
  template: `
    <med-stepper #stepper="medStepper" [showNavigation]="false" [(activeIndex)]="activeIndex">
      <med-step-panel label="Account">Account content</med-step-panel>
      <med-step-panel label="Profile">Profile content</med-step-panel>
      <med-step-panel label="Review">
        <button type="button" class="panel-back" (click)="stepper.back()">Back</button>
      </med-step-panel>
    </med-stepper>
  `,
})
class HostComponent {
  activeIndex = 2;
}

describe('Stepper review cases', () => {
  it('a back button inside the last panel returns to the previous step', () => {
    TestBed.configureTestingModule({ imports: [HostComponent] });
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    const root = fixture.nativeElement as HTMLElement;

    (root.querySelector('med-step-panel:not([hidden]) .panel-back') as HTMLButtonElement).click();
    fixture.detectChanges();

    expect(fixture.componentInstance.activeIndex).toBe(1);
    const visible = Array.from(root.querySelectorAll<HTMLElement>('med-step-panel')).find(
      (el) => !el.hidden,
    );
    expect(visible?.getAttribute('aria-label')).toBe('Profile');
  });
});
