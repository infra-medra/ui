import { ApplicationRef, Component, ElementRef, ViewChild, ChangeDetectionStrategy } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { OverlayModule } from '@angular/cdk/overlay';
import { Observable } from 'rxjs';
import { ConfirmPopupService } from './confirm-popup.service';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  template: `<button #trigger type="button">Delete</button>`,
})
class HostComponent {
  @ViewChild('trigger') trigger!: ElementRef<HTMLButtonElement>;
}

function popups(): HTMLElement[] {
  return [...document.querySelectorAll<HTMLElement>('.cdk-overlay-container med-confirm-popup-content')];
}

function completion(closed$: Observable<unknown>): Promise<void> {
  return new Promise((resolve) => closed$.subscribe({ complete: () => resolve() }));
}

describe('ConfirmPopupService with a trigger that is clicked again', () => {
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

  it('closes the open popup before opening a new one, and restores the trigger once the new one closes', async () => {
    const trigger = host.trigger.nativeElement;
    const first = service.confirm(trigger, { message: 'First?' })!;
    appRef.tick();
    const firstResults: unknown[] = [];
    first.closed$.subscribe((r) => firstResults.push(r));
    const firstDone = completion(first.closed$);

    const second = service.confirm(trigger, { message: 'Second?' })!;
    appRef.tick();
    await firstDone;

    expect(firstResults).toEqual([undefined]);
    expect(popups()).toHaveLength(1);
    expect(popups()[0].textContent).toContain('Second?');
    expect(trigger.getAttribute('aria-expanded')).toBe('true');
    expect(trigger.getAttribute('aria-controls')).toBe(popups()[0].id);

    second.close(false);
    await completion(second.closed$);
    expect(trigger.hasAttribute('aria-expanded')).toBe(false);
    expect(trigger.hasAttribute('aria-controls')).toBe(false);
  });
});
