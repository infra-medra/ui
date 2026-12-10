import { Component, ViewChild, ChangeDetectionStrategy } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { OverlayModule } from '@angular/cdk/overlay';
import { PopoverComponent } from './popover.component';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [PopoverComponent],
  template: `
    <h2 #heading id="popover-heading">Filters</h2>
    <button #trigger type="button" (click)="pop.toggle(trigger)">Toggle</button>
    <div class="other">Elsewhere</div>
    <med-popover #pop [ariaLabel]="ariaLabel" [ariaLabelledBy]="ariaLabelledBy" [dismissable]="dismissable" class="custom-panel-class">
      <p class="content-marker">Arbitrary content</p>
      <button type="button" class="inner-button" (click)="innerClicked = true">Do a thing</button>
    </med-popover>
  `,
})
class HostComponent {
  @ViewChild(PopoverComponent) pop!: PopoverComponent;
  innerClicked = false;
  ariaLabel: string | null = null;
  ariaLabelledBy: string | null = null;
  dismissable = true;
}

function trigger(fixture: { nativeElement: HTMLElement }): HTMLElement {
  return fixture.nativeElement.querySelector('button') as HTMLElement;
}

describe('PopoverComponent', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [OverlayModule] });
  });

  afterEach(() => {
    document.querySelectorAll('.cdk-overlay-container').forEach((el) => el.remove());
  });

  function create() {
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    return fixture;
  }

  it('is closed initially, marks <med-popover> itself as hidden, and never projects its content', () => {
    const fixture = create();
    expect(document.querySelector('.cdk-overlay-pane')).toBeNull();
    expect(fixture.nativeElement.querySelector('med-popover')!.className).toContain('hidden');
    expect(document.body.textContent).not.toContain('Arbitrary content');
  });

  // @scenario OVL-015.S1
  it('OVL-015.S1: toggle() opens on the first call and closes on the second', () => {
    const fixture = create();
    expect(document.querySelector('.cdk-overlay-pane')).toBeNull();
    expect(fixture.componentInstance.pop.isOpen).toBe(false);
    trigger(fixture).click();
    fixture.detectChanges();
    expect(document.querySelector('.cdk-overlay-pane')).not.toBeNull();
    expect(document.querySelector('.cdk-overlay-pane')!.textContent).toContain('Arbitrary content');

    trigger(fixture).click();
    fixture.detectChanges();
    expect(document.querySelector('.cdk-overlay-pane')).toBeNull();
  });

  it('has no backdrop (non-modal, like Menu/Select)', () => {
    const fixture = create();
    trigger(fixture).click();
    fixture.detectChanges();
    expect(document.querySelector('.cdk-overlay-backdrop')).toBeNull();
  });

  // @scenario OVL-015.S3
  it('OVL-015.S3: moves focus to the first focusable element inside the pane on open', () => {
    const fixture = create();
    trigger(fixture).click();
    fixture.detectChanges();
    const button = document.querySelector<HTMLButtonElement>('.cdk-overlay-pane .inner-button');
    expect(button?.textContent).toBe('Do a thing');
    const paragraph = document.querySelector('.cdk-overlay-pane .content-marker');
    expect(paragraph?.tagName).toBe('P');
    expect(paragraph!.compareDocumentPosition(button!) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(document.activeElement).toBe(button);
  });

  it('gives the pane role="dialog"', () => {
    const fixture = create();
    trigger(fixture).click();
    fixture.detectChanges();
    expect(document.querySelector('.cdk-overlay-pane')!.getAttribute('role')).toBe('dialog');
  });

  it('has no aria-label on the pane by default', () => {
    const fixture = create();
    trigger(fixture).click();
    fixture.detectChanges();
    expect(document.querySelector('.cdk-overlay-pane')!.hasAttribute('aria-label')).toBe(false);
  });

  it('sets aria-label on the pane when ariaLabel is provided', () => {
    // Set before the first detectChanges() — mutating between two
    // detectChanges() calls trips NG0100 (expression-changed-after-checked).
    const fixture = TestBed.createComponent(HostComponent);
    fixture.componentInstance.ariaLabel = 'Filter options';
    fixture.detectChanges();

    trigger(fixture).click();
    fixture.detectChanges();
    expect(document.querySelector('.cdk-overlay-pane')!.getAttribute('aria-label')).toBe('Filter options');
  });

  it('closes on Escape', () => {
    const fixture = create();
    trigger(fixture).click();
    fixture.detectChanges();

    document.querySelector('.cdk-overlay-pane')!.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }));
    fixture.detectChanges();

    expect(document.querySelector('.cdk-overlay-pane')).toBeNull();
  });

  it('projected content stays interactive (arbitrary buttons inside still work)', () => {
    const fixture = create();
    trigger(fixture).click();
    fixture.detectChanges();

    document.querySelector<HTMLButtonElement>('.inner-button')!.click();
    fixture.detectChanges();

    expect(fixture.componentInstance.innerClicked).toBe(true);
  });

  it('isOpen reflects the current state', () => {
    const fixture = create();
    expect(fixture.componentInstance.pop.isOpen).toBe(false);

    trigger(fixture).click();
    fixture.detectChanges();
    expect(fixture.componentInstance.pop.isOpen).toBe(true);
  });

  it('close() closes it programmatically', () => {
    const fixture = create();
    trigger(fixture).click();
    fixture.detectChanges();
    expect(document.querySelector('.cdk-overlay-pane')).not.toBeNull();

    fixture.componentInstance.pop.close();
    fixture.detectChanges();
    expect(document.querySelector('.cdk-overlay-pane')).toBeNull();
  });

  it('destroying the host while open closes the overlay', () => {
    const fixture = create();
    trigger(fixture).click();
    fixture.detectChanges();
    expect(document.querySelector('.cdk-overlay-pane')).not.toBeNull();

    fixture.destroy();

    expect(document.querySelector('.cdk-overlay-pane')).toBeNull();
  });

  describe('class', () => {
    it('merges the consumer class onto the pane without breaking panelClass (real bug: a merged multi-token string threw in CDK)', () => {
      const fixture = create();
      trigger(fixture).click();
      fixture.detectChanges();

      const pane = document.querySelector('.cdk-overlay-pane')!;
      expect(pane.classList.contains('custom-panel-class')).toBe(true);
      expect(pane.classList.contains('rounded-lg')).toBe(true); // internal default class still present
    });
  });

  describe('ariaLabelledBy', () => {
    it('has no aria-labelledby on the pane by default', () => {
      const fixture = create();
      trigger(fixture).click();
      fixture.detectChanges();
      expect(document.querySelector('.cdk-overlay-pane')!.hasAttribute('aria-labelledby')).toBe(false);
    });

    it('sets aria-labelledby on the pane when provided', () => {
      const fixture = TestBed.createComponent(HostComponent);
      fixture.componentInstance.ariaLabelledBy = 'popover-heading';
      fixture.detectChanges();

      trigger(fixture).click();
      fixture.detectChanges();
      expect(document.querySelector('.cdk-overlay-pane')!.getAttribute('aria-labelledby')).toBe('popover-heading');
    });
  });

  describe('dismissable', () => {
    function outsideClick(): void {
      const event = new MouseEvent('click', { bubbles: true, cancelable: true });
      document.querySelector('.other')!.dispatchEvent(event);
    }

    it('defaults to true (unchanged) — an outside click closes it', () => {
      const fixture = create();
      trigger(fixture).click();
      fixture.detectChanges();
      expect(document.querySelector('.cdk-overlay-pane')).not.toBeNull();

      outsideClick();
      fixture.detectChanges();
      expect(document.querySelector('.cdk-overlay-pane')).toBeNull();
    });

    it('false keeps the panel open on an outside click', () => {
      const fixture = TestBed.createComponent(HostComponent);
      fixture.componentInstance.dismissable = false;
      fixture.detectChanges();

      trigger(fixture).click();
      fixture.detectChanges();
      outsideClick();
      fixture.detectChanges();

      expect(document.querySelector('.cdk-overlay-pane')).not.toBeNull();
    });

    it('Escape still closes it even when dismissable is false (only outside-click is gated)', () => {
      const fixture = TestBed.createComponent(HostComponent);
      fixture.componentInstance.dismissable = false;
      fixture.detectChanges();

      trigger(fixture).click();
      fixture.detectChanges();
      document.querySelector('.cdk-overlay-pane')!.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }));
      fixture.detectChanges();

      expect(document.querySelector('.cdk-overlay-pane')).toBeNull();
    });
  });

  describe('UI-009.S2 lifecycle and explicit target override', () => {
    it('[UI-009.S2] emits shown/hidden and supports show(event, target) override', () => {
      @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
        standalone: true,
        imports: [PopoverComponent],
        template: `
          <button type="button" id="btn-a" (click)="pop.show($event, anchor)">Open</button>
          <span id="explicit-anchor">Anchor</span>
          <med-popover #pop (shown)="shownCount = shownCount + 1" (hidden)="hiddenCount = hiddenCount + 1">
            <p>Popover content</p>
          </med-popover>
        `,
      })
      class OverrideHost {
        shownCount = 0;
        hiddenCount = 0;
        get anchor(): HTMLElement {
          return document.querySelector('#explicit-anchor') as HTMLElement;
        }
      }

      const fixture = TestBed.createComponent(OverrideHost);
      fixture.detectChanges();

      (fixture.nativeElement.querySelector('#btn-a') as HTMLButtonElement).click();
      fixture.detectChanges();

      expect(fixture.componentInstance.shownCount).toBe(1);
      expect(document.querySelector('.cdk-overlay-pane')?.textContent).toContain('Popover content');

      document.querySelector('.cdk-overlay-pane')!.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }));
      fixture.detectChanges();
      expect(fixture.componentInstance.hiddenCount).toBe(1);
    });
  });
});

describe('PopoverComponent (focus on show and content template)', () => {
  @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
    standalone: true,
    imports: [PopoverComponent],
    template: `
      <button #trigger type="button" class="trigger" (click)="pop.toggle(trigger)">Toggle</button>
      <div class="other">Elsewhere</div>
      <med-popover
        #pop
        [focusOnShow]="focusOnShow"
        [dismissable]="dismissable"
        (hidden)="hiddenCount = hiddenCount + 1"
      >
        @if (useTemplate) {
          <ng-template #content let-closeFn let-close="close">
            <p class="template-marker">From the template</p>
            <button type="button" class="done" (click)="useImplicit ? closeFn() : close()">Done</button>
          </ng-template>
        }
        @if (textOnly) {
          <p class="projected-text">Only text here</p>
        } @else {
          <p class="projected-text">Projected text</p>
          <button type="button" class="disabled-button" disabled>Unavailable</button>
          <button type="button" class="first-enabled">Pick</button>
        }
      </med-popover>
    `,
  })
  class FocusHostComponent {
    @ViewChild(PopoverComponent) pop!: PopoverComponent;
    focusOnShow = true;
    dismissable = true;
    useTemplate = false;
    useImplicit = false;
    textOnly = false;
    hiddenCount = 0;
  }

  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [OverlayModule] });
  });

  afterEach(() => {
    document.querySelectorAll('.cdk-overlay-container').forEach((el) => el.remove());
  });

  function create(configure?: (host: FocusHostComponent) => void) {
    const fixture = TestBed.createComponent(FocusHostComponent);
    configure?.(fixture.componentInstance);
    fixture.detectChanges();
    return fixture;
  }

  function open(fixture: { nativeElement: HTMLElement; detectChanges(): void }): HTMLButtonElement {
    const button = fixture.nativeElement.querySelector('.trigger') as HTMLButtonElement;
    button.focus();
    button.click();
    fixture.detectChanges();
    return button;
  }

  function pane(): HTMLElement | null {
    return document.querySelector<HTMLElement>('.cdk-overlay-pane');
  }

  function escape(): void {
    pane()!.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }));
  }

  // @scenario OVL-015.S2
  it('OVL-015.S2: a non-dismissable popover stays open on an outside click but closes on Escape', () => {
    const fixture = create((host) => (host.dismissable = false));
    open(fixture);

    document.querySelector('.other')!.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
    fixture.detectChanges();
    expect(pane()).not.toBeNull();

    escape();
    fixture.detectChanges();
    expect(pane()).toBeNull();
  });

  // @scenario OVL-015.S4
  it('OVL-015.S4: focuses the pane when its content has nothing focusable', () => {
    @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
      standalone: true,
      imports: [PopoverComponent],
      template: `
        <button #trigger type="button" class="trigger" (click)="pop.toggle(trigger)">Toggle</button>
        <med-popover #pop>
          <p>Only text here</p>
        </med-popover>
      `,
    })
    class TextOnlyHostComponent {}

    const fixture = TestBed.createComponent(TextOnlyHostComponent);
    fixture.detectChanges();
    open(fixture);
    expect(pane()!.textContent).toContain('Only text here');
    expect(document.activeElement).toBe(pane());
  });

  it('still projects an element named #content as plain content', () => {
    @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
      standalone: true,
      imports: [PopoverComponent],
      template: `
        <button #trigger type="button" class="trigger" (click)="pop.toggle(trigger)">Toggle</button>
        <med-popover #pop>
          <div #content class="named-content">Named element</div>
        </med-popover>
      `,
    })
    class NamedElementHostComponent {}

    const fixture = TestBed.createComponent(NamedElementHostComponent);
    fixture.detectChanges();
    open(fixture);
    expect(pane()!.querySelector('.named-content')?.textContent).toBe('Named element');
  });

  // @scenario OVL-015.S5
  it('OVL-015.S5: focusOnShow false keeps focus on the trigger', () => {
    const fixture = create((host) => (host.focusOnShow = false));
    const button = open(fixture);
    expect(pane()!.querySelector('.first-enabled')).not.toBeNull();
    expect(document.activeElement).toBe(button);
  });

  it('skips a disabled button when choosing the first focusable element', () => {
    const fixture = create();
    open(fixture);
    expect(document.activeElement).toBe(pane()!.querySelector('.first-enabled'));
  });

  it('returns focus to the trigger after Escape', () => {
    const fixture = create();
    const button = open(fixture);
    expect(document.activeElement).not.toBe(button);

    escape();
    fixture.detectChanges();
    expect(pane()).toBeNull();
    expect(document.activeElement).toBe(button);
  });

  // @scenario OVL-027.S1
  it('OVL-027.S1: a #content template replaces the projected content and closes the popover', () => {
    const fixture = create((host) => (host.useTemplate = true));
    open(fixture);

    expect(pane()!.querySelector('.template-marker')?.textContent).toBe('From the template');
    expect(pane()!.querySelector('.projected-text')).toBeNull();

    pane()!.querySelector<HTMLButtonElement>('.done')!.click();
    fixture.detectChanges();
    expect(pane()).toBeNull();
    expect(fixture.componentInstance.pop.isOpen).toBe(false);
    expect(fixture.componentInstance.hiddenCount).toBe(1);
  });

  it('the #content context $implicit closes the popover too', () => {
    const fixture = create((host) => {
      host.useTemplate = true;
      host.useImplicit = true;
    });
    open(fixture);

    pane()!.querySelector<HTMLButtonElement>('.done')!.click();
    fixture.detectChanges();
    expect(pane()).toBeNull();
  });
});
