import { ApplicationRef, Component, TemplateRef, viewChild, ChangeDetectionStrategy } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { OverlayModule } from '@angular/cdk/overlay';
import { ConfirmDialogComponent } from './confirm-dialog.component';
import { ConfirmDialogService } from './confirm-dialog.service';
import { ConfirmDialogData, ConfirmDialogOptions } from './confirm-dialog.types';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [ConfirmDialogComponent],
  template: `
    <med-confirm-dialog key="a" [closeOnEscape]="false" acceptIcon="check">
      <ng-template #message let-data>
        <span class="host-message">Host: {{ data.message }}</span>
      </ng-template>
    </med-confirm-dialog>
    <med-confirm-dialog key="element">
      <p #message>Not a template</p>
    </med-confirm-dialog>
  `,
})
class HostsComponent {}

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  template: `
    <ng-template #messageTpl let-data>
      <strong class="custom-message">Custom: {{ data.message }}</strong>
    </ng-template>
    <ng-template #headlessTpl let-onReject="onReject">
      <div class="custom-headless"><button type="button" (click)="onReject()">Close</button></div>
    </ng-template>
  `,
})
class TemplatesComponent {
  readonly messageTpl = viewChild.required<TemplateRef<{ $implicit: ConfirmDialogData }>>('messageTpl');
  readonly headlessTpl =
    viewChild.required<TemplateRef<{ $implicit: ConfirmDialogData; onAccept: () => void; onReject: () => void }>>('headlessTpl');
}

function container(): HTMLElement {
  return document.querySelector('.cdk-overlay-container') as HTMLElement;
}

function shells(): HTMLElement[] {
  return [...container().querySelectorAll<HTMLElement>('med-dialog-shell')];
}

function shell(): HTMLElement {
  return shells()[0];
}

function button(label: string): HTMLButtonElement {
  return [...container().querySelectorAll('button')].find((b) => b.textContent?.trim() === label) as HTMLButtonElement;
}

function pressEscape(): void {
  shell().dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
}

function describedBy(el: HTMLElement): HTMLElement | null {
  const id = el.getAttribute('aria-describedby');
  return id ? document.getElementById(id) : null;
}

/** Asserts that `btn` holds a `med-icon` named `icon` placed before its `label` text. */
function expectIconBeforeLabel(btn: HTMLButtonElement, icon: string, label: string): void {
  const iconEl = btn.querySelector(`med-icon[data-icon="${icon}"]`);
  expect(iconEl).not.toBeNull();
  const walker = document.createTreeWalker(btn, NodeFilter.SHOW_TEXT);
  let labelNode: Node | null = null;
  while (walker.nextNode()) {
    if (walker.currentNode.textContent?.includes(label)) {
      labelNode = walker.currentNode;
      break;
    }
  }
  expect(labelNode).not.toBeNull();
  expect(iconEl!.compareDocumentPosition(labelNode!) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
}

describe('ConfirmDialogService parity', () => {
  let service: ConfirmDialogService;
  let appRef: ApplicationRef;

  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [OverlayModule, HostsComponent, TemplatesComponent] });
    service = TestBed.inject(ConfirmDialogService);
    appRef = TestBed.inject(ApplicationRef);
  });

  afterEach(() => {
    document.querySelectorAll('.cdk-overlay-container').forEach((el) => el.remove());
    document.querySelectorAll('style').forEach((el) => {
      if (el.textContent?.includes('data-dialog-id')) {
        el.remove();
      }
    });
  });

  function confirm(options: ConfirmDialogOptions) {
    const ref = service.confirm(options);
    appRef.tick();
    return ref;
  }

  function createHosts() {
    const fixture = TestBed.createComponent(HostsComponent);
    fixture.detectChanges();
    return fixture;
  }

  function createTemplates() {
    const fixture = TestBed.createComponent(TemplatesComponent);
    fixture.detectChanges();
    return fixture.componentInstance;
  }

  describe('OVL-010', () => {
    // @scenario OVL-010.S1
    it('OVL-010.S1: accept resolves closed$ with true and reject with false', () => {
      const results: Array<boolean | undefined> = [];
      confirm({ message: 'Proceed?' }).closed$.subscribe((r) => results.push(r));
      expect(shells()).toHaveLength(1);
      button('Yes').click();
      appRef.tick();
      expect(results).toEqual([true]);

      confirm({ message: 'Proceed?' }).closed$.subscribe((r) => results.push(r));
      expect(shells()).toHaveLength(1);
      button('No').click();
      appRef.tick();
      expect(results).toEqual([true, false]);
    });

    // @scenario OVL-010.S2
    it('OVL-010.S2: Escape resolves closed$ with undefined', () => {
      const results: Array<boolean | undefined> = [];
      confirm({ header: 'Title', message: 'Proceed?' }).closed$.subscribe((r) => results.push(r));
      expect(shells()).toHaveLength(1);
      pressEscape();
      appRef.tick();
      expect(results).toEqual([undefined]);
    });

    // @scenario OVL-010.S3
    it('OVL-010.S3: with closeOnEscape and dismissableMask false, Escape and a backdrop click keep it open; reject still closes', () => {
      const results: Array<boolean | undefined> = [];
      confirm({ header: 'Unsaved changes', message: 'Discard?', closeOnEscape: false, dismissableMask: false }).closed$.subscribe((r) =>
        results.push(r),
      );

      pressEscape();
      appRef.tick();
      expect(shells()).toHaveLength(1);

      (document.querySelector('.cdk-overlay-backdrop') as HTMLElement).click();
      appRef.tick();
      expect(shells()).toHaveLength(1);
      expect(results).toEqual([]);

      button('No').click();
      appRef.tick();
      expect(results).toEqual([false]);
      expect(shells()).toHaveLength(0);
    });

    // @scenario OVL-010.S4
    it('OVL-010.S4: renders an alertdialog named by its header and described by its message', () => {
      confirm({ header: 'Remove file', message: 'Delete the file?' });
      const header = shell().querySelector('h2') as HTMLElement;

      expect(header.textContent).toBe('Remove file');
      expect(shell().getAttribute('role')).toBe('alertdialog');
      expect(shell().getAttribute('aria-labelledby')).toBe(header.id);
      expect(describedBy(shell())?.textContent?.trim()).toBe('Delete the file?');
    });

    // @scenario OVL-010.S5
    it('OVL-010.S5: renders acceptIcon and rejectIcon before the button labels', () => {
      confirm({ message: 'Proceed?', acceptIcon: 'check', rejectIcon: 'x-mark' });

      expectIconBeforeLabel(button('Yes'), 'check', 'Yes');
      expectIconBeforeLabel(button('No'), 'x-mark', 'No');
    });

    it('renders no button icon when acceptIcon and rejectIcon are unset', () => {
      confirm({ message: 'Proceed?' });

      expect(button('Yes').querySelector('med-icon')).toBeNull();
      expect(button('No').querySelector('med-icon')).toBeNull();
    });

    it('describes the dialog by the messageTemplate wrapper', () => {
      const templates = createTemplates();
      confirm({ header: 'Remove file', message: 'Delete?', messageTemplate: templates.messageTpl() });

      expect(describedBy(shell())?.querySelector('.custom-message')?.textContent).toBe('Custom: Delete?');
    });

    it('gives a headless confirmation the alertdialog role but no description', () => {
      const templates = createTemplates();
      confirm({ header: 'Remove file', message: 'Delete?', headlessTemplate: templates.headlessTpl() });

      expect(shell().querySelector('.custom-headless')).not.toBeNull();
      expect(shell().getAttribute('role')).toBe('alertdialog');
      expect(shell().hasAttribute('aria-describedby')).toBe(false);
    });

    it('opens without a backdrop when modal is false', () => {
      confirm({ message: 'Proceed?', modal: false });

      expect(shells()).toHaveLength(1);
      expect(document.querySelector('.cdk-overlay-backdrop')).toBeNull();
      expect(shell().hasAttribute('aria-modal')).toBe(false);
    });

    it('forwards breakpoints as a media rule scoped to the dialog', () => {
      confirm({ message: 'Proceed?', breakpoints: { '640px': '90vw' } });
      const dialogId = shell().getAttribute('data-dialog-id')!;

      const styleEl = [...document.querySelectorAll('style')].find((el) => el.textContent?.includes(dialogId));
      expect(styleEl?.textContent).toContain('@media (max-width: 640px)');
      expect(styleEl?.textContent).toContain('90vw');
    });

    it('gives two open confirmations distinct message ids', () => {
      confirm({ message: 'First?' });
      confirm({ message: 'Second?' });
      const [first, second] = shells();

      expect(first.getAttribute('aria-describedby')).not.toBe(second.getAttribute('aria-describedby'));
      expect(describedBy(first)?.textContent?.trim()).toBe('First?');
      expect(describedBy(second)?.textContent?.trim()).toBe('Second?');
    });
  });

  describe('OVL-011', () => {
    // @scenario OVL-011.S1
    it('OVL-011.S1: focuses the reject button when opened with defaults', () => {
      confirm({ message: 'Proceed?' });

      expect(document.activeElement).toBe(button('No'));
    });

    // @scenario OVL-011.S2
    it('OVL-011.S2: a host with key "a" does not handle a call with key "ab"', () => {
      createHosts();
      confirm({ key: 'ab', message: 'Other' });

      expect(shell().querySelector('.host-message')).toBeNull();
      expect(shell().textContent).toContain('Other');
      expect(button('Yes').querySelector('med-icon')).toBeNull();
    });

    // @scenario OVL-011.S3
    it('OVL-011.S3: host inputs are defaults that the call overrides', () => {
      createHosts();
      const results: Array<boolean | undefined> = [];

      confirm({ key: 'a', message: 'Archive?' }).closed$.subscribe((r) => results.push(r));
      expect(shell().querySelector('.host-message')?.textContent).toBe('Host: Archive?');
      pressEscape();
      appRef.tick();
      expect(shells()).toHaveLength(1);
      expectIconBeforeLabel(button('Yes'), 'check', 'Yes');
      button('No').click();
      appRef.tick();
      expect(results).toEqual([false]);

      confirm({ key: 'a', message: 'Archive?', closeOnEscape: true }).closed$.subscribe((r) => results.push(r));
      pressEscape();
      appRef.tick();
      expect(shells()).toHaveLength(0);
      expect(results).toEqual([false, undefined]);
    });

    it('ignores an element named #message on the host and shows the plain message', () => {
      createHosts();
      confirm({ key: 'element', message: 'Plain text' });

      expect(shell().textContent).toContain('Plain text');
      expect(shell().textContent).not.toContain('Not a template');
      expect(describedBy(shell())?.textContent?.trim()).toBe('Plain text');
    });
  });
});
