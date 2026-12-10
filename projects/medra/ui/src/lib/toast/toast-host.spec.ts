import { ApplicationRef, Component, signal, ChangeDetectionStrategy } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { OverlayModule } from '@angular/cdk/overlay';
import { ToastComponent } from './toast.component';
import { ToastService } from './toast.service';
import { ToastCloseEvent } from './toast.types';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [ToastComponent],
  template: `
    <med-toast key="a" position="top-left" />
    @if (showB()) {
      <med-toast key="b" position="bottom-right" [life]="1000" (closed)="hostEvents.push($event)" />
    }
  `,
})
class TwoHostsComponent {
  readonly showB = signal(true);
  readonly hostEvents: ToastCloseEvent[] = [];
}

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [ToastComponent],
  template: `
    <med-toast key="plain">
      <p #message>Not a message template</p>
      <div #headless>Not a headless template</div>
    </med-toast>
  `,
})
class ElementSlotsComponent {}

function stacks(): HTMLElement[] {
  return [...document.querySelectorAll<HTMLElement>('med-toast-container')];
}

function wrapperOf(stack: HTMLElement): CSSStyleDeclaration {
  return (stack.closest('.cdk-global-overlay-wrapper') as HTMLElement).style;
}

describe('ToastComponent hosts', () => {
  let service: ToastService;
  let appRef: ApplicationRef;

  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [OverlayModule, TwoHostsComponent, ElementSlotsComponent] });
    service = TestBed.inject(ToastService);
    appRef = TestBed.inject(ApplicationRef);
  });

  afterEach(() => {
    jest.useRealTimers();
    document.querySelectorAll('.cdk-overlay-container').forEach((el) => el.remove());
  });

  function twoHosts() {
    const fixture = TestBed.createComponent(TwoHostsComponent);
    fixture.detectChanges();
    return fixture;
  }

  // @scenario OVL-020.S1
  it('OVL-020.S1: a host does not display messages for another key', () => {
    twoHosts();
    service.add({ key: 'a', detail: 'For A', sticky: true });
    service.add({ key: 'b', detail: 'For B', sticky: true });
    appRef.tick();

    const stackA = stacks().find((s) => s.textContent?.includes('For A')) as HTMLElement;
    expect(stackA).toBeDefined();
    expect(stackA.textContent).not.toContain('For B');
  });

  // @scenario OVL-020.S2
  it('OVL-020.S2: hosts at different positions get separate stacks', () => {
    twoHosts();
    service.add({ key: 'a', detail: 'Top left', sticky: true });
    service.add({ key: 'b', detail: 'Bottom right', sticky: true });
    appRef.tick();

    expect(stacks()).toHaveLength(2);
    const topLeft = stacks().find((s) => s.textContent?.includes('Top left')) as HTMLElement;
    const bottomRight = stacks().find((s) => s.textContent?.includes('Bottom right')) as HTMLElement;
    expect(topLeft).not.toBe(bottomRight);
    expect(topLeft.textContent).not.toContain('Bottom right');
    expect(wrapperOf(topLeft).justifyContent).toBe('flex-start');
    expect(wrapperOf(topLeft).alignItems).toBe('flex-start');
    expect(wrapperOf(bottomRight).justifyContent).toBe('flex-end');
    expect(wrapperOf(bottomRight).alignItems).toBe('flex-end');
  });

  // @scenario OVL-020.S3
  it('OVL-020.S3: the host life is the default life of its messages', () => {
    jest.useFakeTimers();
    twoHosts();
    service.add({ key: 'b', detail: 'Short' });
    appRef.tick();

    jest.advanceTimersByTime(999);
    appRef.tick();
    expect(document.body.textContent).toContain('Short');

    jest.advanceTimersByTime(1);
    appRef.tick();
    expect(document.body.textContent).not.toContain('Short');
  });

  // @scenario OVL-020.S4
  it('OVL-020.S4: destroying a host removes its stack', () => {
    const fixture = twoHosts();
    service.add({ key: 'a', detail: 'Stays', sticky: true });
    service.add({ key: 'b', detail: 'Goes', sticky: true });
    appRef.tick();
    expect(stacks()).toHaveLength(2);

    fixture.componentInstance.showB.set(false);
    fixture.detectChanges();
    appRef.tick();

    expect(stacks()).toHaveLength(1);
    expect(document.body.textContent).toContain('Stays');
    expect(document.body.textContent).not.toContain('Goes');
  });

  // @scenario OVL-020.S5
  it('OVL-020.S5: plain elements named #message and #headless are not used as templates', () => {
    TestBed.createComponent(ElementSlotsComponent).detectChanges();
    service.add({ key: 'plain', summary: 'Title', detail: 'Body', sticky: true });
    appRef.tick();

    const stack = stacks()[0];
    expect(stack.querySelector('med-message')).not.toBeNull();
    expect(stack.textContent).toContain('Title');
    expect(stack.textContent).toContain('Body');
    expect(stack.textContent).not.toContain('Not a message template');
    expect(stack.textContent).not.toContain('Not a headless template');
    expect(stack.querySelector('[aria-label="Close"]')).not.toBeNull();
  });

  // @scenario OVL-034.S1
  it('OVL-034.S1: the close button emits once from closed$ and from the host (closed)', () => {
    const fixture = twoHosts();
    const serviceEvents: ToastCloseEvent[] = [];
    service.closed$.subscribe((e) => serviceEvents.push(e));
    const id = service.add({ key: 'b', detail: 'Closable', sticky: true });
    appRef.tick();

    (stacks()[0].querySelector('[aria-label="Close"]') as HTMLButtonElement).click();
    appRef.tick();

    expect(serviceEvents).toHaveLength(1);
    expect(serviceEvents[0].reason).toBe('close');
    expect(serviceEvents[0].message.id).toBe(id);
    expect(fixture.componentInstance.hostEvents).toHaveLength(1);
    expect(fixture.componentInstance.hostEvents[0].reason).toBe('close');
    expect(fixture.componentInstance.hostEvents[0].message.id).toBe(id);
  });

  it('uses the single shared stack again once every host is destroyed', () => {
    const fixture = twoHosts();
    fixture.destroy();

    service.add({ detail: 'Shared one', sticky: true });
    service.add({ detail: 'Shared two', sticky: true, position: 'bottom-left' });
    appRef.tick();

    expect(stacks()).toHaveLength(1);
    expect(stacks()[0].textContent).toContain('Shared one');
    expect(stacks()[0].textContent).toContain('Shared two');
  });
});
