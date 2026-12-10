import { ApplicationRef, Component, ElementRef, TemplateRef, ViewChild, ChangeDetectionStrategy } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { OverlayModule } from '@angular/cdk/overlay';
import { Observable } from 'rxjs';
import { ConfirmPopupComponent } from './confirm-popup.component';
import { ConfirmPopupService } from './confirm-popup.service';
import { ConfirmPopupOptions } from './confirm-popup.types';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [ConfirmPopupComponent],
  template: `
    <button #trigger type="button">Delete</button>
    <button #second type="button" aria-expanded="false">Archive</button>
    <ng-template #contentTpl let-data>
      <strong class="custom-content">Custom: {{ data.message }}</strong>
    </ng-template>
    <ng-template #headlessTpl let-data let-onAccept="onAccept" let-onReject="onReject">
      <div class="custom-headless">
        <button type="button" class="custom-accept" (click)="onAccept()">Go</button>
        <button type="button" class="custom-reject" (click)="onReject()">Nope</button>
      </div>
    </ng-template>
    <med-confirm-popup key="a" [closeOnEscape]="false" acceptIcon="check" />
    <med-confirm-popup key="content-element">
      <p #content>Not a content template</p>
    </med-confirm-popup>
    <med-confirm-popup key="headless-element">
      <div #headless>Not a headless template</div>
    </med-confirm-popup>
  `,
})
class HostComponent {
  @ViewChild('trigger') trigger!: ElementRef<HTMLButtonElement>;
  @ViewChild('second') second!: ElementRef<HTMLButtonElement>;
  @ViewChild('contentTpl') contentTpl!: TemplateRef<any>;
  @ViewChild('headlessTpl') headlessTpl!: TemplateRef<any>;
}

function container(): HTMLElement {
  return document.querySelector('.cdk-overlay-container') as HTMLElement;
}

function popups(): HTMLElement[] {
  return [...container().querySelectorAll<HTMLElement>('med-confirm-popup-content')];
}

function popup(): HTMLElement {
  return popups()[0];
}

function button(label: string): HTMLButtonElement {
  return [...container().querySelectorAll('button')].find((b) => b.textContent?.trim() === label) as HTMLButtonElement;
}

function pressEscape(): void {
  container().dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
}

function completion(closed$: Observable<unknown>): Promise<void> {
  return new Promise((resolve) => closed$.subscribe({ complete: () => resolve() }));
}

describe('ConfirmPopupService parity', () => {
  let service: ConfirmPopupService;
  let host: HostComponent;
  let appRef: ApplicationRef;

  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [OverlayModule, HostComponent] });
    service = TestBed.inject(ConfirmPopupService);
    appRef = TestBed.inject(ApplicationRef);
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    host = fixture.componentInstance;
  });

  afterEach(() => {
    document.querySelectorAll('.cdk-overlay-container').forEach((el) => el.remove());
  });

  function confirm(options: ConfirmPopupOptions, origin: HTMLElement = host.trigger.nativeElement) {
    const handle = service.confirm(origin, options)!;
    appRef.tick();
    return handle;
  }

  // @scenario OVL-012.S1
  it('OVL-012.S1: is anchored to its trigger and is an alertdialog described by its message', () => {
    confirm({ message: 'Delete the row?' });

    expect(container().querySelector('.cdk-overlay-connected-position-bounding-box')).not.toBeNull();
    expect(container().querySelector('.cdk-global-overlay-wrapper')).toBeNull();
    expect(popup().getAttribute('role')).toBe('alertdialog');
    const describedBy = popup().getAttribute('aria-describedby');
    expect(describedBy).toBeTruthy();
    expect(document.getElementById(describedBy!)?.textContent?.trim()).toBe('Delete the row?');
  });

  // @scenario OVL-012.S2
  it('OVL-012.S2: resolves true when a headless template calls its accept callback', async () => {
    const handle = confirm({ message: 'Archive?', headlessTemplate: host.headlessTpl });
    const results: unknown[] = [];
    handle.closed$.subscribe((r) => results.push(r));

    (container().querySelector('.custom-accept') as HTMLButtonElement).click();
    await completion(handle.closed$);

    expect(results).toEqual([true]);
  });

  // @scenario OVL-012.S3
  it('OVL-012.S3: renders acceptIcon and rejectIcon inside the buttons before their labels', () => {
    confirm({ message: 'Publish?', acceptIcon: 'check', rejectIcon: 'x-mark' });

    const accept = button('Yes');
    const reject = button('No');
    const acceptIcon = accept.querySelector('med-icon[data-icon="check"]');
    const rejectIcon = reject.querySelector('med-icon[data-icon="x-mark"]');
    expect(acceptIcon).not.toBeNull();
    expect(rejectIcon).not.toBeNull();
    expect(accept.firstElementChild).toBe(acceptIcon);
    expect(reject.firstElementChild).toBe(rejectIcon);
    expect(accept.textContent?.trim()).toBe('Yes');
    expect(reject.textContent?.trim()).toBe('No');
  });

  // @scenario OVL-012.S4
  it('OVL-012.S4: stays open on Escape with closeOnEscape false, and reject still resolves false', async () => {
    const handle = confirm({ message: 'Discard?', closeOnEscape: false });
    const results: unknown[] = [];
    handle.closed$.subscribe((r) => results.push(r));

    pressEscape();
    appRef.tick();
    expect(popups()).toHaveLength(1);
    expect(results).toEqual([]);

    button('No').click();
    await completion(handle.closed$);
    expect(results).toEqual([false]);
    expect(popups()).toHaveLength(0);
  });

  // @scenario OVL-012.S5
  it('OVL-012.S5: sets aria-expanded and aria-controls on the trigger while open and removes them on close', async () => {
    const trigger = host.trigger.nativeElement;
    expect(trigger.hasAttribute('aria-expanded')).toBe(false);

    const handle = confirm({ message: 'Delete?' });
    expect(trigger.getAttribute('aria-expanded')).toBe('true');
    expect(popup().id).toBeTruthy();
    expect(trigger.getAttribute('aria-controls')).toBe(popup().id);

    button('No').click();
    await completion(handle.closed$);
    expect(trigger.hasAttribute('aria-expanded')).toBe(false);
    expect(trigger.hasAttribute('aria-controls')).toBe(false);
  });

  // @scenario OVL-012.S7
  it('OVL-012.S7: is described by the content template wrapper, and a headless popup has no description', async () => {
    const handle = confirm({ message: 'Proceed?', contentTemplate: host.contentTpl });
    const describedBy = popup().getAttribute('aria-describedby');
    expect(describedBy).toBeTruthy();
    const described = document.getElementById(describedBy!);
    expect(described?.querySelector('.custom-content')?.textContent).toBe('Custom: Proceed?');

    button('No').click();
    await completion(handle.closed$);

    confirm({ message: 'Proceed?', headlessTemplate: host.headlessTpl });
    expect(popup().hasAttribute('aria-describedby')).toBe(false);
  });

  // @scenario OVL-012.S8
  it('OVL-012.S8: uses the host inputs as defaults that the call overrides', async () => {
    const first = confirm({ key: 'a', message: 'Leave?' });
    pressEscape();
    appRef.tick();
    expect(popups()).toHaveLength(1);
    expect(button('Yes').querySelector('med-icon[data-icon="check"]')).not.toBeNull();

    button('No').click();
    await completion(first.closed$);

    const second = confirm({ key: 'a', message: 'Leave?', closeOnEscape: true });
    const results: unknown[] = [];
    second.closed$.subscribe((r) => results.push(r));
    pressEscape();
    await completion(second.closed$);
    expect(results).toEqual([undefined]);
    expect(popups()).toHaveLength(0);
  });

  it('closes on Escape when closeOnEscape is not set', async () => {
    const handle = confirm({ message: 'Proceed?' });
    pressEscape();
    await completion(handle.closed$);
    expect(popups()).toHaveLength(0);
  });

  it('restores a trigger aria-expanded value that was set before opening', async () => {
    const second = host.second.nativeElement;
    const handle = confirm({ message: 'Archive?' }, second);
    expect(second.getAttribute('aria-expanded')).toBe('true');

    button('No').click();
    await completion(handle.closed$);
    expect(second.getAttribute('aria-expanded')).toBe('false');
    expect(second.hasAttribute('aria-controls')).toBe(false);
  });

  it('gives two open popups distinct popup and message ids', () => {
    confirm({ message: 'First?' });
    confirm({ message: 'Second?' }, host.second.nativeElement);

    const [a, b] = popups();
    expect(a.id).not.toBe(b.id);
    expect(a.getAttribute('aria-describedby')).not.toBe(b.getAttribute('aria-describedby'));
  });

  it('ignores a plain element named #content on a host and shows the plain message', () => {
    confirm({ key: 'content-element', message: 'Plain text' });

    expect(popup().textContent).toContain('Plain text');
    expect(popup().textContent).not.toContain('Not a content template');
  });

  it('ignores a plain element named #headless on a host and keeps the built-in buttons', () => {
    confirm({ key: 'headless-element', message: 'Plain text' });

    expect(popup().textContent).toContain('Plain text');
    expect(popup().textContent).not.toContain('Not a headless template');
    expect(button('Yes')).toBeDefined();
    expect(button('No')).toBeDefined();
  });
});
