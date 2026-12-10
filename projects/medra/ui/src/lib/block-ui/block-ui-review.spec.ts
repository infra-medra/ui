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
    <med-block-ui fullScreen [blocked]="first()" blockedLabel="First" [maskClass]="maskClass()" />
    <med-block-ui fullScreen [blocked]="second()" blockedLabel="Second" />
  `,
})
class TwoFullScreenHostComponent {
  readonly first = signal(false);
  readonly second = signal(false);
  readonly maskClass = signal('');
}

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [BlockUiComponent],
  template: `
    <div #card class="card" style="position: static">
      <button type="button">Inside</button>
    </div>
    <med-block-ui [blocked]="blocked()" [target]="card" />
  `,
})
class StaticTargetHostComponent {
  readonly blocked = signal(false);
}

describe('BlockUI review fixes', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [OverlayModule, TwoFullScreenHostComponent, StaticTargetHostComponent],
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

  function panel(label: string): HTMLElement | null {
    return document.querySelector(`.cdk-overlay-pane [role="status"][aria-label="${label}"]`);
  }

  it('makes the full-screen panel tabbable so the focus trap can hold focus', async () => {
    const fixture = TestBed.createComponent(TwoFullScreenHostComponent);
    fixture.componentInstance.first.set(true);
    await render(fixture);
    expect(panel('First')!.getAttribute('tabindex')).toBe('0');
  });

  it('keeps body busy and focus in the remaining mask until the last full-screen block unblocks', async () => {
    document.body.setAttribute('aria-busy', 'false');
    const fixture = TestBed.createComponent(TwoFullScreenHostComponent);
    await render(fixture);
    const trigger = fixture.nativeElement.querySelector('.trigger') as HTMLButtonElement;
    trigger.focus();

    fixture.componentInstance.first.set(true);
    await render(fixture);
    fixture.componentInstance.second.set(true);
    await render(fixture);
    expect(document.body.getAttribute('aria-busy')).toBe('true');

    fixture.componentInstance.first.set(false);
    await render(fixture);
    expect(panel('First')).toBeNull();
    expect(document.body.getAttribute('aria-busy')).toBe('true');
    expect(panel('Second')!.contains(document.activeElement)).toBe(true);

    fixture.componentInstance.second.set(false);
    await render(fixture);
    expect(document.body.getAttribute('aria-busy')).toBe('false');
  });

  it('positions an inline static target and gives it static back', async () => {
    const fixture = TestBed.createComponent(StaticTargetHostComponent);
    await render(fixture);
    const card = fixture.nativeElement.querySelector('.card') as HTMLElement;
    fixture.componentInstance.blocked.set(true);
    await render(fixture);
    expect(card.style.position).toBe('relative');
    fixture.componentInstance.blocked.set(false);
    await render(fixture);
    expect(card.style.position).toBe('static');
  });

  it('updates the full-screen backdrop when maskClass changes while blocked', async () => {
    const fixture = TestBed.createComponent(TwoFullScreenHostComponent);
    fixture.componentInstance.maskClass.set('bg-surface-950/50');
    fixture.componentInstance.first.set(true);
    await render(fixture);
    fixture.componentInstance.maskClass.set('bg-primary-950/40');
    await render(fixture);
    const backdrop = document.querySelector('.cdk-overlay-backdrop')!;
    expect(backdrop.classList).toContain('bg-primary-950/40');
    expect(backdrop.classList).not.toContain('bg-surface-950/50');
  });
});
