import { Component, signal, ChangeDetectionStrategy } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { InteractivityChecker } from '@angular/cdk/a11y';
import { OverlayModule } from '@angular/cdk/overlay';
import { BlockUiComponent } from './block-ui.component';

/** jsdom has no layout, so the CDK's visibility checks reject every element; treat focusable elements as such. */
const checkerStub: Partial<InteractivityChecker> = {
  isDisabled: (el: HTMLElement) => el.hasAttribute('disabled'),
  isVisible: () => true,
  isFocusable: (el: HTMLElement) => el instanceof HTMLButtonElement || el.hasAttribute('tabindex'),
  isTabbable: (el: HTMLElement) => el instanceof HTMLButtonElement,
};

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [BlockUiComponent],
  template: `
    <button type="button" class="trigger">Run</button>
    <med-block-ui fullScreen [blocked]="first()" blockedLabel="First" />
    <med-block-ui fullScreen [blocked]="second()" blockedLabel="Second" />
  `,
})
class TwoFullScreenHostComponent {
  readonly first = signal(false);
  readonly second = signal(false);
}

describe('BlockUI full-screen focus order', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [OverlayModule, TwoFullScreenHostComponent],
      providers: [{ provide: InteractivityChecker, useValue: checkerStub }],
    });
  });

  afterEach(() => {
    document.body.removeAttribute('aria-busy');
    document.querySelectorAll('.cdk-overlay-container').forEach((el) => (el.innerHTML = ''));
  });

  async function render<T>(fixture: ComponentFixture<T>): Promise<void> {
    fixture.detectChanges();
    TestBed.tick();
    await fixture.whenStable();
  }

  it('returns focus to the trigger when blocks close in the order they opened', async () => {
    const fixture = TestBed.createComponent(TwoFullScreenHostComponent);
    await render(fixture);
    const trigger = fixture.nativeElement.querySelector('.trigger') as HTMLButtonElement;
    trigger.focus();

    fixture.componentInstance.first.set(true);
    await render(fixture);
    fixture.componentInstance.second.set(true);
    await render(fixture);

    fixture.componentInstance.first.set(false);
    await render(fixture);
    fixture.componentInstance.second.set(false);
    await render(fixture);

    expect(document.activeElement).toBe(trigger);
  });

  it('returns focus to the trigger when blocks close in reverse order', async () => {
    const fixture = TestBed.createComponent(TwoFullScreenHostComponent);
    await render(fixture);
    const trigger = fixture.nativeElement.querySelector('.trigger') as HTMLButtonElement;
    trigger.focus();

    fixture.componentInstance.first.set(true);
    await render(fixture);
    fixture.componentInstance.second.set(true);
    await render(fixture);

    fixture.componentInstance.second.set(false);
    await render(fixture);
    expect(document.querySelector('[aria-label="First"]')!.contains(document.activeElement)).toBe(true);
    fixture.componentInstance.first.set(false);
    await render(fixture);

    expect(document.activeElement).toBe(trigger);
  });
});
