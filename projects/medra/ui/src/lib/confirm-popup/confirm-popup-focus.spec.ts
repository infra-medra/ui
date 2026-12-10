import { ApplicationRef, Component, ElementRef, ViewChild, ChangeDetectionStrategy } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { OverlayModule } from '@angular/cdk/overlay';
import { FocusTrapFactory, InteractivityChecker } from '@angular/cdk/a11y';
import { ConfirmPopupService } from './confirm-popup.service';
import { ConfirmPopupOptions } from './confirm-popup.types';

/**
 * jsdom has no layout, so the CDK's visibility checks reject every element.
 * This stub treats enabled buttons as tabbable and anything with a tabindex
 * as focusable, which is what a browser reports for the popup.
 */
const checkerStub: Partial<InteractivityChecker> = {
  isDisabled: (el: HTMLElement) => el.hasAttribute('disabled'),
  isVisible: () => true,
  isFocusable: (el: HTMLElement) => (el instanceof HTMLButtonElement && !el.disabled) || el.hasAttribute('tabindex'),
  isTabbable: (el: HTMLElement) => el instanceof HTMLButtonElement && !el.disabled,
};

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  template: `<button #trigger type="button">Delete</button>`,
})
class HostComponent {
  @ViewChild('trigger') trigger!: ElementRef<HTMLButtonElement>;
}

function button(label: string): HTMLButtonElement {
  const container = document.querySelector('.cdk-overlay-container') as HTMLElement;
  return [...container.querySelectorAll('button')].find((b) => b.textContent?.trim() === label) as HTMLButtonElement;
}

describe('ConfirmPopupService initial focus under the focus trap', () => {
  let service: ConfirmPopupService;
  let host: HostComponent;
  let appRef: ApplicationRef;
  let trapFactory: FocusTrapFactory;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [OverlayModule, HostComponent],
      providers: [{ provide: InteractivityChecker, useValue: checkerStub }],
    });
    service = TestBed.inject(ConfirmPopupService);
    appRef = TestBed.inject(ApplicationRef);
    trapFactory = TestBed.inject(FocusTrapFactory);
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    host = fixture.componentInstance;
  });

  afterEach(() => {
    document.querySelectorAll('.cdk-overlay-container').forEach((el) => el.remove());
  });

  /** Opens a popup, then runs the trap's initial focus as the browser does once the view is stable. */
  function openAndRunTrap(options: ConfirmPopupOptions) {
    const handle = service.confirm(host.trigger.nativeElement, options)!;
    appRef.tick();
    host.trigger.nativeElement.focus();
    const pane = document.querySelector('.cdk-overlay-pane') as HTMLElement;
    const trap = trapFactory.create(pane);
    trap.focusInitialElement();
    trap.destroy();
    return handle;
  }

  // @scenario OVL-012.S6
  it('OVL-012.S6: is modal and keeps focus on the reject button by default, or on accept with defaultFocus "accept"', () => {
    const first = openAndRunTrap({ message: 'Delete the row?' });
    const popup = document.querySelector('med-confirm-popup-content') as HTMLElement;
    expect(popup.getAttribute('aria-modal')).toBe('true');
    expect(document.activeElement).toBe(button('No'));

    first.close();

    openAndRunTrap({ message: 'Delete the row?', defaultFocus: 'accept' });
    expect(document.activeElement).toBe(button('Yes'));
  });

  it('focuses the popup itself with defaultFocus "none"', () => {
    openAndRunTrap({ message: 'Delete the row?', defaultFocus: 'none' });

    expect(document.activeElement).toBe(document.querySelector('med-confirm-popup-content'));
  });

  it('opens the overlay with a focus trap', () => {
    service.confirm(host.trigger.nativeElement, { message: 'Delete the row?' });
    appRef.tick();

    expect(document.querySelectorAll('.cdk-overlay-pane .cdk-focus-trap-anchor, .cdk-focus-trap-anchor').length).toBeGreaterThan(0);
  });
});
