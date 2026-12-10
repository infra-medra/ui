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
    <med-block-ui [blocked]="blocked()" [maskClass]="maskClass()">
      <button type="button">Save</button>
    </med-block-ui>
  `,
})
class WrapHostComponent {
  readonly blocked = signal(false);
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
    <div #frozen class="frozen" inert>
      <button type="button">Frozen</button>
    </div>
    <med-block-ui [blocked]="blocked()" [target]="card" />
    <med-block-ui [blocked]="frozenBlocked()" [target]="frozen" />
  `,
})
class TargetHostComponent {
  readonly blocked = signal(false);
  readonly frozenBlocked = signal(false);
}

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [BlockUiComponent],
  template: `
    <button type="button" class="trigger">Run</button>
    @if (shown()) {
      <med-block-ui fullScreen [blocked]="blocked()" blockedLabel="Saving" [maskClass]="maskClass()">
        <p>Page content</p>
      </med-block-ui>
    }
  `,
})
class FullScreenHostComponent {
  readonly shown = signal(true);
  readonly blocked = signal(false);
  readonly maskClass = signal('');
}

describe('BlockUI parity', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [OverlayModule, WrapHostComponent, TargetHostComponent, FullScreenHostComponent],
      providers: [{ provide: InteractivityChecker, useValue: checkerStub }],
    });
  });

  afterEach(() => {
    document.body.removeAttribute('aria-busy');
    document.querySelectorAll('.cdk-overlay-container').forEach((el) => (el.innerHTML = ''));
  });

  function render<T>(fixture: ComponentFixture<T>): void {
    fixture.detectChanges();
    TestBed.tick();
  }

  function wrapper(fixture: ComponentFixture<WrapHostComponent>): HTMLElement {
    return fixture.nativeElement.querySelector('med-block-ui > div') as HTMLElement;
  }

  function wrapMask(fixture: ComponentFixture<WrapHostComponent>): HTMLElement | null {
    return fixture.nativeElement.querySelector('med-block-ui > [role="status"]');
  }

  function overlayPanel(): HTMLElement | null {
    return document.querySelector('.cdk-overlay-pane [role="status"]');
  }

  function backdrop(): HTMLElement | null {
    return document.querySelector('.cdk-overlay-backdrop');
  }

  // @scenario OVL-022.S1
  it('OVL-022.S1: blocking makes the content inert and shows a labelled mask', () => {
    const fixture = TestBed.createComponent(WrapHostComponent);
    render(fixture);
    fixture.componentInstance.blocked.set(true);
    render(fixture);
    expect(wrapper(fixture).hasAttribute('inert')).toBe(true);
    expect(wrapMask(fixture)?.getAttribute('aria-label')).toBe('Loading');
  });

  // @scenario OVL-022.S2
  it('OVL-022.S2: unblocking restores the target position', () => {
    const fixture = TestBed.createComponent(TargetHostComponent);
    render(fixture);
    const card = fixture.nativeElement.querySelector('.card') as HTMLElement;
    card.style.position = '';
    fixture.componentInstance.blocked.set(true);
    render(fixture);
    expect(card.style.position).toBe('relative');
    fixture.componentInstance.blocked.set(false);
    render(fixture);
    expect(card.style.position).toBe('');
  });

  // @scenario OVL-022.S3
  it('OVL-022.S3: a blocked target is inert and busy, and neither once unblocked', () => {
    const fixture = TestBed.createComponent(TargetHostComponent);
    render(fixture);
    const card = fixture.nativeElement.querySelector('.card') as HTMLElement;
    expect(card.hasAttribute('inert')).toBe(false);

    fixture.componentInstance.blocked.set(true);
    render(fixture);
    expect(card.hasAttribute('inert')).toBe(true);
    expect(card.getAttribute('aria-busy')).toBe('true');

    fixture.componentInstance.blocked.set(false);
    render(fixture);
    expect(card.hasAttribute('inert')).toBe(false);
    expect(card.hasAttribute('aria-busy')).toBe(false);
  });

  // @scenario OVL-022.S4
  it('OVL-022.S4: the wrapped content is busy only while blocked', () => {
    const fixture = TestBed.createComponent(WrapHostComponent);
    render(fixture);
    expect(wrapper(fixture).hasAttribute('aria-busy')).toBe(false);
    fixture.componentInstance.blocked.set(true);
    render(fixture);
    expect(wrapper(fixture).getAttribute('aria-busy')).toBe('true');
    fixture.componentInstance.blocked.set(false);
    render(fixture);
    expect(wrapper(fixture).hasAttribute('aria-busy')).toBe(false);
  });

  // @scenario OVL-022.S5
  it('OVL-022.S5: full screen covers the page, traps focus, ignores Escape and backdrop clicks, then restores', async () => {
    const fixture = TestBed.createComponent(FullScreenHostComponent);
    render(fixture);
    const trigger = fixture.nativeElement.querySelector('.trigger') as HTMLButtonElement;
    trigger.focus();

    fixture.componentInstance.blocked.set(true);
    render(fixture);
    await fixture.whenStable();

    const panel = overlayPanel();
    expect(panel).not.toBeNull();
    expect(backdrop()).not.toBeNull();
    expect(panel!.getAttribute('aria-label')).toBe('Saving');
    expect(panel!.contains(document.activeElement)).toBe(true);
    expect(document.body.getAttribute('aria-busy')).toBe('true');

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    panel!.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    backdrop()!.click();
    render(fixture);
    expect(overlayPanel()).not.toBeNull();

    fixture.componentInstance.blocked.set(false);
    render(fixture);
    await fixture.whenStable();
    expect(overlayPanel()).toBeNull();
    expect(document.body.hasAttribute('aria-busy')).toBe(false);
    expect(document.activeElement).toBe(trigger);
  });

  // @scenario OVL-022.S6
  it('OVL-022.S6: maskClass replaces the default z-index and background', () => {
    const fixture = TestBed.createComponent(WrapHostComponent);
    fixture.componentInstance.maskClass.set('z-30 bg-surface-950/50');
    fixture.componentInstance.blocked.set(true);
    render(fixture);
    const classes = wrapMask(fixture)!.className.split(/\s+/);
    expect(classes).toContain('z-30');
    expect(classes).toContain('bg-surface-950/50');
    expect(classes).not.toContain('z-10');
    expect(classes).not.toContain('bg-surface-0/70');
  });

  it('keeps an already-inert target inert after unblocking', () => {
    const fixture = TestBed.createComponent(TargetHostComponent);
    render(fixture);
    const frozen = fixture.nativeElement.querySelector('.frozen') as HTMLElement;
    fixture.componentInstance.frozenBlocked.set(true);
    render(fixture);
    fixture.componentInstance.frozenBlocked.set(false);
    render(fixture);
    expect(frozen.hasAttribute('inert')).toBe(true);
  });

  it('removes the full-screen overlay and aria-busy when destroyed while blocked', async () => {
    const fixture = TestBed.createComponent(FullScreenHostComponent);
    fixture.componentInstance.blocked.set(true);
    render(fixture);
    await fixture.whenStable();
    expect(overlayPanel()).not.toBeNull();

    fixture.componentInstance.shown.set(false);
    render(fixture);
    await fixture.whenStable();
    expect(overlayPanel()).toBeNull();
    expect(document.body.hasAttribute('aria-busy')).toBe(false);
  });

  it('merges maskClass onto the full-screen backdrop', async () => {
    const fixture = TestBed.createComponent(FullScreenHostComponent);
    fixture.componentInstance.maskClass.set('bg-surface-950/50');
    fixture.componentInstance.blocked.set(true);
    render(fixture);
    await fixture.whenStable();
    expect(backdrop()!.classList).toContain('bg-surface-950/50');
  });
});
