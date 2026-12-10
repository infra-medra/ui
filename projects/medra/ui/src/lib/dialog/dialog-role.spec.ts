import { ApplicationRef, Component, ChangeDetectionStrategy } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { OverlayModule } from '@angular/cdk/overlay';
import { DialogOptions, DialogService } from './dialog.service';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  template: `<p id="summary">Three files will be removed.</p>`,
})
class SummaryContentComponent {}

function shell(): HTMLElement {
  return document.querySelector('.cdk-overlay-container med-dialog-shell') as HTMLElement;
}

describe('DialogService role and description', () => {
  let service: DialogService;
  let appRef: ApplicationRef;

  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [OverlayModule] });
    service = TestBed.inject(DialogService);
    appRef = TestBed.inject(ApplicationRef);
  });

  afterEach(() => {
    document.querySelectorAll('.cdk-overlay-container').forEach((el) => el.remove());
  });

  function open(options: DialogOptions): void {
    service.open(SummaryContentComponent, options);
    appRef.tick();
  }

  // @scenario DLD-008.S1
  it('DLD-008.S1: sets role="alertdialog" and aria-describedby from the options', () => {
    open({ header: 'Remove files', role: 'alertdialog', ariaDescribedBy: 'summary' });

    expect(shell().getAttribute('role')).toBe('alertdialog');
    expect(shell().getAttribute('aria-describedby')).toBe('summary');
  });

  // @scenario DLD-008.S2
  it('DLD-008.S2: defaults to role="dialog" with no aria-describedby', () => {
    open({ header: 'Remove files' });

    expect(shell().getAttribute('role')).toBe('dialog');
    expect(shell().hasAttribute('aria-describedby')).toBe(false);
  });
});
