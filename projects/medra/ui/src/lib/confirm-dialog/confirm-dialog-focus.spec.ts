import { ApplicationRef } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { OverlayModule } from '@angular/cdk/overlay';
import { FocusTrapFactory, InteractivityChecker } from '@angular/cdk/a11y';
import { ConfirmDialogService } from './confirm-dialog.service';
import { ConfirmDialogOptions } from './confirm-dialog.types';

/**
 * jsdom has no layout, so the CDK's visibility checks reject every element.
 * This stub treats any enabled button as focusable and tabbable, which is
 * what a browser reports for the dialog's buttons.
 */
const checkerStub: Partial<InteractivityChecker> = {
  isDisabled: (el: HTMLElement) => el.hasAttribute('disabled'),
  isVisible: () => true,
  isFocusable: (el: HTMLElement) => el instanceof HTMLButtonElement && !el.disabled,
  isTabbable: (el: HTMLElement) => el instanceof HTMLButtonElement && !el.disabled,
};

function button(label: string): HTMLButtonElement {
  const container = document.querySelector('.cdk-overlay-container') as HTMLElement;
  return [...container.querySelectorAll('button')].find((b) => b.textContent?.trim() === label) as HTMLButtonElement;
}

describe('ConfirmDialogService initial focus under the focus trap', () => {
  let service: ConfirmDialogService;
  let appRef: ApplicationRef;
  let trapFactory: FocusTrapFactory;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [OverlayModule],
      providers: [{ provide: InteractivityChecker, useValue: checkerStub }],
    });
    service = TestBed.inject(ConfirmDialogService);
    appRef = TestBed.inject(ApplicationRef);
    trapFactory = TestBed.inject(FocusTrapFactory);
  });

  afterEach(() => {
    document.querySelectorAll('.cdk-overlay-container').forEach((el) => el.remove());
  });

  /** Opens a confirmation, then runs the trap's initial focus as the browser does once the view is stable. */
  function openAndRunTrap(options: ConfirmDialogOptions): void {
    service.confirm(options);
    appRef.tick();
    const pane = document.querySelector('.cdk-overlay-pane') as HTMLElement;
    const trap = trapFactory.create(pane);
    trap.focusInitialElement();
    trap.destroy();
  }

  it('keeps focus on the reject button by default, not on the header close button', () => {
    openAndRunTrap({ header: 'Remove member', message: 'Alex will lose access.' });

    expect(document.querySelector('[data-dialog-close]')).not.toBeNull();
    expect(document.activeElement).toBe(button('No'));
  });

  it('keeps focus on the accept button with defaultFocus "accept"', () => {
    openAndRunTrap({ header: 'Remove member', message: 'Alex will lose access.', defaultFocus: 'accept' });

    expect(document.activeElement).toBe(button('Yes'));
  });

  it('keeps focus on the header close button with defaultFocus "close"', () => {
    openAndRunTrap({ header: 'Remove member', message: 'Alex will lose access.', defaultFocus: 'close', rejectVisible: true });

    expect(document.activeElement).toBe(document.querySelector('[data-dialog-close]'));
  });
});
