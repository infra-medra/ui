import { Component, ChangeDetectionStrategy } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { StepsComponent } from './steps.component';
import { StepItem } from './steps.types';

const ITEMS: StepItem[] = [{ label: 'Cart', controls: 'panel-a' }, { label: 'Shipping' }, { label: 'Payment', disabled: true }, { label: 'Confirm' }];

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [StepsComponent],
  template: `
    <med-steps [items]="items" [(activeIndex)]="activeIndex" [readonly]="readonly" [stepTemplate]="useTemplate ? stepTpl : null" />
    <ng-template #stepTpl let-item let-index="index" let-state="state" let-disabled="disabled">
      <span class="custom-step">{{ index }}:{{ item.label }}:{{ state }}:{{ disabled }}</span>
    </ng-template>
  `,
})
class HostComponent {
  items: StepItem[] = ITEMS;
  activeIndex = 0;
  readonly = false;
  useTemplate = false;
}

function steps(fixture: ComponentFixture<unknown>): HTMLElement[] {
  return Array.from((fixture.nativeElement as HTMLElement).querySelectorAll('li'));
}

function customTexts(fixture: ComponentFixture<unknown>): (string | undefined)[] {
  return steps(fixture).map((li) => li.querySelector('.custom-step')?.textContent?.trim());
}

describe('Steps parity', () => {
  function create(configure?: (host: HostComponent) => void): ComponentFixture<HostComponent> {
    const fixture = TestBed.createComponent(HostComponent);
    configure?.(fixture.componentInstance);
    fixture.detectChanges();
    return fixture;
  }

  // @scenario NAV-015.S1
  it('NAV-015.S1: ArrowRight moves focus to the next step without activating it', () => {
    const fixture = create();
    const buttons = Array.from((fixture.nativeElement as HTMLElement).querySelectorAll('button'));
    buttons[0].focus();
    buttons[0].dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true, cancelable: true }));
    fixture.detectChanges();
    expect(document.activeElement).toBe(buttons[1]);
    expect(fixture.componentInstance.activeIndex).toBe(0);
  });

  // @scenario NAV-015.S2
  it('NAV-015.S2: a stepTemplate replaces every step with the item, index, state and disabled flag', () => {
    const fixture = create((host) => {
      host.activeIndex = 1;
      host.useTemplate = true;
    });
    expect(customTexts(fixture)).toEqual([
      '0:Cart:completed:false',
      '1:Shipping:active:false',
      '2:Payment:upcoming:true',
      '3:Confirm:upcoming:false',
    ]);
    for (const li of steps(fixture)) {
      expect(li.querySelector('med-icon')).toBeNull();
      expect(li.querySelector('.rounded-full')).toBeNull();
    }
    expect((fixture.nativeElement as HTMLElement).querySelector('[aria-current="step"]')?.textContent).toContain('1:Shipping');
  });

  // @scenario NAV-015.S3
  it('NAV-015.S3: an item controls id becomes aria-controls on its interactive step only', () => {
    const fixture = create();
    const buttons = Array.from((fixture.nativeElement as HTMLElement).querySelectorAll('button'));
    expect(buttons[0].getAttribute('aria-controls')).toBe('panel-a');
    expect(buttons.slice(1).every((button) => !button.hasAttribute('aria-controls'))).toBe(true);
  });

  it('a read-only steps list renders the template too', () => {
    const fixture = create((host) => {
      host.readonly = true;
      host.useTemplate = true;
    });
    expect((fixture.nativeElement as HTMLElement).querySelectorAll('button')).toHaveLength(0);
    expect(customTexts(fixture)).toEqual([
      '0:Cart:active:false',
      '1:Shipping:upcoming:false',
      '2:Payment:upcoming:true',
      '3:Confirm:upcoming:false',
    ]);
  });
});
