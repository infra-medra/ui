import { Component, ChangeDetectionStrategy } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { StepPanelComponent } from './step-panel.component';
import { StepperComponent } from './stepper.component';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [StepperComponent, StepPanelComponent],
  template: `
    <med-stepper [linear]="linear" (completed)="completedCount = completedCount + 1">
      <med-step-panel label="Cart">Cart content</med-step-panel>
      <med-step-panel label="Shipping">Shipping content</med-step-panel>
      <med-step-panel label="Payment">Payment content</med-step-panel>
      <med-step-panel label="Review">Review content</med-step-panel>
    </med-stepper>
  `,
})
class WizardHostComponent {
  linear = false;
  completedCount = 0;
}

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [StepperComponent, StepPanelComponent],
  template: `
    <med-stepper #stepper="medStepper" [showNavigation]="false" (completed)="completedCount = completedCount + 1">
      <med-step-panel label="Account">
        <button type="button" class="panel-next" (click)="stepper.next()">Continue</button>
      </med-step-panel>
      <med-step-panel label="Profile">
        <button type="button" class="panel-back" (click)="stepper.back()">Go back</button>
        <button type="button" class="panel-next" (click)="stepper.next()">Continue</button>
      </med-step-panel>
      <med-step-panel label="Review">
        <button type="button" class="panel-next" (click)="stepper.next()">Submit</button>
      </med-step-panel>
    </med-stepper>
  `,
})
class PanelNavigationHostComponent {
  completedCount = 0;
}

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [StepperComponent, StepPanelComponent],
  template: `
    <med-stepper [orientation]="orientation">
      <ng-template #step let-item let-index="index" let-state="state">
        <span class="custom-step">{{ index }}:{{ item.label }}:{{ state }}</span>
      </ng-template>
      <med-step-panel label="Account">Account content</med-step-panel>
      <med-step-panel label="Profile">
        <ng-template #step><span class="inner-template">Not a header</span></ng-template>
        Profile content
      </med-step-panel>
      <med-step-panel label="Review">Review content</med-step-panel>
    </med-stepper>
  `,
})
class TemplateHostComponent {
  orientation: 'horizontal' | 'vertical' = 'horizontal';
}

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [StepperComponent, StepPanelComponent],
  template: `
    <med-stepper [orientation]="orientation">
      <med-step-panel label="Account">Account content</med-step-panel>
      <med-step-panel label="Profile">Profile content</med-step-panel>
      <med-step-panel label="Review">Review content</med-step-panel>
    </med-stepper>
  `,
})
class PlainHostComponent {
  orientation: 'horizontal' | 'vertical' = 'horizontal';
}

function root(fixture: ComponentFixture<unknown>): HTMLElement {
  return fixture.nativeElement as HTMLElement;
}

function headerButtons(fixture: ComponentFixture<unknown>): HTMLButtonElement[] {
  return Array.from(root(fixture).querySelectorAll('nav button'));
}

function visiblePanel(fixture: ComponentFixture<unknown>): HTMLElement {
  return Array.from(root(fixture).querySelectorAll<HTMLElement>('med-step-panel')).find((el) => !el.hidden)!;
}

function navButton(fixture: ComponentFixture<unknown>, label: string): HTMLButtonElement {
  return Array.from(root(fixture).querySelectorAll<HTMLButtonElement>('button')).find((b) => b.textContent?.trim() === label)!;
}

function activeHeaderIndex(fixture: ComponentFixture<unknown>): number {
  return Array.from(root(fixture).querySelectorAll('nav li')).findIndex((li) => li.querySelector('[aria-current="step"]') !== null);
}

describe('Stepper parity', () => {
  function create<T>(type: new () => T, configure?: (host: T) => void): ComponentFixture<T> {
    const fixture = TestBed.createComponent(type);
    configure?.(fixture.componentInstance);
    fixture.detectChanges();
    return fixture;
  }

  // @scenario NAV-016.S1
  it('NAV-016.S1: the final button emits completed and keeps the last step', () => {
    const fixture = create(WizardHostComponent);
    for (let i = 0; i < 3; i++) {
      navButton(fixture, 'Next').click();
      fixture.detectChanges();
    }
    expect(visiblePanel(fixture).textContent?.trim()).toBe('Review content');

    navButton(fixture, 'Finish').click();
    fixture.detectChanges();
    expect(fixture.componentInstance.completedCount).toBe(1);
    expect(visiblePanel(fixture).textContent?.trim()).toBe('Review content');
  });

  // @scenario NAV-016.S2
  it('NAV-016.S2: a linear stepper on step 1 disables the later headers and keeps earlier ones clickable', () => {
    const fixture = create(WizardHostComponent, (host) => (host.linear = true));
    navButton(fixture, 'Next').click();
    fixture.detectChanges();

    const items = Array.from(root(fixture).querySelectorAll('med-steps li'));
    expect(items[0].querySelector('button')).not.toBeNull();
    expect(items[1].querySelector('button')).not.toBeNull();
    expect(items[2].querySelector('button')).toBeNull();
    expect(items[3].querySelector('button')).toBeNull();

    items[0].querySelector('button')!.click();
    fixture.detectChanges();
    expect(visiblePanel(fixture).textContent?.trim()).toBe('Cart content');
  });

  // @scenario NAV-016.S3
  it('NAV-016.S3: buttons inside the panels move the stepper through medStepper next() and back()', () => {
    const fixture = create(PanelNavigationHostComponent);
    expect(root(fixture).querySelector('div.mt-4.flex.justify-between')).toBeNull();

    (visiblePanel(fixture).querySelector('.panel-next') as HTMLButtonElement).click();
    fixture.detectChanges();
    expect(activeHeaderIndex(fixture)).toBe(1);

    (visiblePanel(fixture).querySelector('.panel-next') as HTMLButtonElement).click();
    fixture.detectChanges();
    expect(activeHeaderIndex(fixture)).toBe(2);
    expect(fixture.componentInstance.completedCount).toBe(0);

    (visiblePanel(fixture).querySelector('.panel-next') as HTMLButtonElement).click();
    fixture.detectChanges();
    expect(activeHeaderIndex(fixture)).toBe(2);
    expect(fixture.componentInstance.completedCount).toBe(1);

    navigateBack(fixture);
  });

  function navigateBack(fixture: ComponentFixture<PanelNavigationHostComponent>): void {
    const stepper = fixture.debugElement.children[0].componentInstance as StepperComponent;
    stepper.back();
    fixture.detectChanges();
    expect(activeHeaderIndex(fixture)).toBe(1);
    (visiblePanel(fixture).querySelector('.panel-back') as HTMLButtonElement).click();
    fixture.detectChanges();
    expect(activeHeaderIndex(fixture)).toBe(0);
  }

  // @scenario NAV-016.S4
  it('NAV-016.S4: a #step template replaces every header step in both orientations', () => {
    for (const orientation of ['horizontal', 'vertical'] as const) {
      const fixture = create(TemplateHostComponent, (host) => (host.orientation = orientation));
      const items = Array.from(root(fixture).querySelectorAll('nav li'));
      expect(items.map((li) => li.querySelector('.custom-step')?.textContent?.trim())).toEqual([
        '0:Account:active',
        '1:Profile:upcoming',
        '2:Review:upcoming',
      ]);
      expect(items.every((li) => li.querySelector('.rounded-full') === null)).toBe(true);
      expect(root(fixture).querySelector('nav [aria-current="step"]')?.textContent).toContain('0:Account');
      fixture.destroy();
    }
  });

  // @scenario NAV-016.S5
  it('NAV-016.S5: each header step points at its own panel with aria-controls in both orientations', () => {
    for (const orientation of ['horizontal', 'vertical'] as const) {
      const fixture = create(PlainHostComponent, (host) => (host.orientation = orientation));
      const panels = Array.from(root(fixture).querySelectorAll<HTMLElement>('med-step-panel'));
      const ids = panels.map((panel) => panel.id);
      expect(ids.every((id) => id.length > 0)).toBe(true);
      expect(new Set(ids).size).toBe(3);
      expect(headerButtons(fixture).map((button) => button.getAttribute('aria-controls'))).toEqual(ids);
      fixture.destroy();
    }
  });

  it('ignores a #step template declared inside a panel', () => {
    const fixture = create(TemplateHostComponent);
    expect(root(fixture).querySelector('nav .inner-template')).toBeNull();
    expect(root(fixture).querySelectorAll('nav .custom-step')).toHaveLength(3);
  });
});
