import { ApplicationRef, Component, TemplateRef, viewChild, ChangeDetectionStrategy } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { OverlayModule } from '@angular/cdk/overlay';
import { ToastService } from './toast.service';
import { ToastCloseEvent, ToastMessage } from './toast.types';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  template: `
    <ng-template #dataTpl let-message>
      <p class="data-body">Count: {{ message.data.count }}</p>
    </ng-template>
    <ng-template #closeTpl let-message let-onClose="onClose">
      <p>{{ message.detail }}</p>
      <button type="button" class="template-close" (click)="onClose()">Done</button>
    </ng-template>
    <ng-template #headlessTpl let-message let-onClose="onClose">
      <div class="custom-headless">
        <button type="button" class="headless-close" (click)="onClose()">Dismiss</button>
      </div>
    </ng-template>
  `,
})
class TemplatesComponent {
  readonly dataTpl = viewChild.required<TemplateRef<{ $implicit: ToastMessage }>>('dataTpl');
  readonly closeTpl = viewChild.required<TemplateRef<{ $implicit: ToastMessage; onClose: () => void }>>('closeTpl');
  readonly headlessTpl = viewChild.required<TemplateRef<{ $implicit: ToastMessage; onClose: () => void }>>('headlessTpl');
}

function container(): HTMLElement {
  return document.querySelector('med-toast-container') as HTMLElement;
}

function messages(): HTMLElement[] {
  return [...container().querySelectorAll<HTMLElement>('med-message')];
}

/** The element that wraps one toast (the parent of its `med-message`). */
function wrapperOf(message: HTMLElement): HTMLElement {
  return message.parentElement as HTMLElement;
}

describe('Toast parity', () => {
  let service: ToastService;
  let appRef: ApplicationRef;

  beforeEach(() => {
    jest.useFakeTimers();
    TestBed.configureTestingModule({
      imports: [OverlayModule, TemplatesComponent],
    });
    service = TestBed.inject(ToastService);
    appRef = TestBed.inject(ApplicationRef);
    jest.spyOn(console, 'warn').mockImplementation(() => undefined);
  });

  afterEach(() => {
    jest.useRealTimers();
    jest.restoreAllMocks();
    document.querySelectorAll('.cdk-overlay-container').forEach((el) => el.remove());
  });

  function show(...args: Parameters<ToastService['show']>): number {
    const id = service.show(...args);
    appRef.tick();
    return id;
  }

  function templates(): TemplatesComponent {
    const fixture = TestBed.createComponent(TemplatesComponent);
    fixture.detectChanges();
    return fixture.componentInstance;
  }

  function advance(ms: number): void {
    jest.advanceTimersByTime(ms);
    appRef.tick();
  }

  describe('pause on hover and focus', () => {
    // @scenario OVL-032.S1
    it('OVL-032.S1: hovering a toast pauses its timer', () => {
      show({ detail: 'Saved', life: 1000 });
      advance(800);

      wrapperOf(messages()[0]).dispatchEvent(new MouseEvent('mouseenter'));
      advance(1000);

      expect(messages()).toHaveLength(1);
    });

    // @scenario OVL-032.S2
    it('OVL-032.S2: leaving restarts the full life', () => {
      show({ detail: 'Saved', life: 1000 });
      const wrapper = wrapperOf(messages()[0]);
      wrapper.dispatchEvent(new MouseEvent('mouseenter'));
      advance(500);

      wrapper.dispatchEvent(new MouseEvent('mouseleave'));
      advance(900);
      expect(messages()).toHaveLength(1);

      advance(100);
      expect(messages()).toHaveLength(0);
    });

    // @scenario OVL-032.S3
    it('OVL-032.S3: focus inside a toast pauses its timer until focus leaves', () => {
      show({ detail: 'Saved', life: 1000 });
      const closeButton = messages()[0].querySelector('button') as HTMLButtonElement;

      closeButton.dispatchEvent(new FocusEvent('focusin', { bubbles: true }));
      advance(2000);
      expect(messages()).toHaveLength(1);

      closeButton.dispatchEvent(new FocusEvent('focusout', { bubbles: true }));
      advance(999);
      expect(messages()).toHaveLength(1);
      advance(1);
      expect(messages()).toHaveLength(0);
    });

    it('keeps the timer paused while focus stays inside after the pointer leaves', () => {
      show({ detail: 'Saved', life: 1000 });
      const wrapper = wrapperOf(messages()[0]);
      wrapper.dispatchEvent(new MouseEvent('mouseenter'));
      wrapper.dispatchEvent(new FocusEvent('focusin', { bubbles: true }));
      wrapper.dispatchEvent(new MouseEvent('mouseleave'));
      advance(5000);

      expect(messages()).toHaveLength(1);
    });

    it('keeps a sticky toast sticky after hover', () => {
      show({ detail: 'Pinned', sticky: true });
      const wrapper = wrapperOf(messages()[0]);
      wrapper.dispatchEvent(new MouseEvent('mouseenter'));
      wrapper.dispatchEvent(new MouseEvent('mouseleave'));
      advance(60_000);

      expect(messages()).toHaveLength(1);
    });
  });

  describe('message options', () => {
    // @scenario OVL-033.S1
    it('OVL-033.S1: icon replaces the severity icon and styleClass is added to the toast element', () => {
      show({ detail: 'Deal', icon: 'star', styleClass: 'promo' });
      const message = messages()[0];

      const icon = message.querySelector('med-icon') as HTMLElement;
      expect(icon).not.toBeNull();
      expect(warnedIcons()).toContain('star');
      expect(icon.querySelector('i.fa-circle-info')).toBeNull();
      expect(wrapperOf(message).classList).toContain('promo');
    });

    // @scenario OVL-033.S2
    it('OVL-033.S2: data reaches the message template', () => {
      const t = templates();
      show({ detail: 'Cart', data: { count: 3 }, messageTemplate: t.dataTpl() });

      expect(container().querySelector('.data-body')?.textContent).toBe('Count: 3');
    });

    // @scenario OVL-033.S3
    it('OVL-033.S3: addAll shows each message in order and returns their ids', () => {
      const ids = service.addAll([{ detail: 'One' }, { detail: 'Two' }, { detail: 'Three' }]);
      appRef.tick();

      expect(messages().map((m) => m.textContent?.replace('Close', '').trim())).toEqual(['One', 'Two', 'Three']);
      expect(ids).toHaveLength(3);
      expect(new Set(ids).size).toBe(3);
    });

    // @scenario OVL-033.S4
    it('OVL-033.S4: onClose from a message template closes only that toast', () => {
      const t = templates();
      show({ detail: 'First', messageTemplate: t.closeTpl(), sticky: true });
      show({ detail: 'Second', sticky: true });

      (container().querySelector('.template-close') as HTMLButtonElement).click();
      appRef.tick();

      expect(messages()).toHaveLength(1);
      expect(container().textContent).toContain('Second');
      expect(container().textContent).not.toContain('First');
    });
  });

  describe('close events', () => {
    function collect(): ToastCloseEvent[] {
      const events: ToastCloseEvent[] = [];
      service.closed$.subscribe((e) => events.push(e));
      return events;
    }

    // @scenario OVL-034.S2
    it('OVL-034.S2: an expired life emits the message with reason life', () => {
      const events = collect();
      const id = show({ detail: 'Saved', life: 1000 });
      advance(1000);

      expect(events).toHaveLength(1);
      expect(events[0].message.id).toBe(id);
      expect(events[0].reason).toBe('life');
    });

    // @scenario OVL-034.S3
    it('OVL-034.S3: dismiss() and clear() do not emit', () => {
      const events = collect();
      const first = show({ detail: 'First', sticky: true });
      show({ detail: 'Second', sticky: true });

      service.dismiss(first);
      service.clear();
      appRef.tick();

      expect(messages()).toHaveLength(0);
      expect(events).toEqual([]);
    });

    it('emits reason close for a headless onClose', () => {
      const events = collect();
      const t = templates();
      const id = show({ detail: 'Custom', headlessTemplate: t.headlessTpl(), sticky: true });

      (container().querySelector('.headless-close') as HTMLButtonElement).click();
      appRef.tick();

      expect(events).toEqual([expect.objectContaining({ reason: 'close', message: expect.objectContaining({ id }) })]);
    });
  });
});

/** Names of icons `med-icon` warned about: the test registers none, so every rendered icon warns. */
function warnedIcons(): string[] {
  return (console.warn as jest.Mock).mock.calls
    .map(([text]) => /Icon "([^"]+)"/.exec(String(text))?.[1])
    .filter((name): name is string => !!name);
}
