import { Component, ChangeDetectionStrategy } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MenuItem } from '../menu/menu.types';
import { DockComponent } from './dock.component';

const helpCommand = jest.fn();

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [DockComponent],
  template: `<med-dock position="top" [items]="items" />`,
})
class HostComponent {
  readonly items: MenuItem[] = [
    { label: 'Mail', icon: 'envelope' },
    { label: 'Help', icon: 'question-mark-circle', url: 'https://example.com/help', command: helpCommand },
  ];
}

function items(fixture: ComponentFixture<unknown>): HTMLElement[] {
  return Array.from(
    (fixture.nativeElement as HTMLElement).querySelectorAll<HTMLElement>('med-dock > button, med-dock > a'),
  );
}

describe('Dock review cases', () => {
  /** Keeps jsdom from attempting a real navigation when a link item is clicked. */
  const preventNavigation = (event: Event) => event.preventDefault();

  beforeEach(() => {
    helpCommand.mockReset();
    document.addEventListener('click', preventNavigation);
  });

  afterEach(() => {
    document.removeEventListener('click', preventNavigation);
  });

  it('clicking a url item runs its command', () => {
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    items(fixture)[1].click();
    expect(helpCommand).toHaveBeenCalledTimes(1);
  });

  it('Space on a url link item activates it like a click', () => {
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    const help = items(fixture)[1];
    const space = new KeyboardEvent('keydown', { key: ' ', bubbles: true, cancelable: true });
    help.dispatchEvent(space);
    expect(space.defaultPrevented).toBe(true);
    expect(helpCommand).toHaveBeenCalledTimes(1);
  });

  it('a top dock grows its items from their top edge', () => {
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    expect(items(fixture).every((item) => item.classList.contains('origin-top'))).toBe(true);
  });
});
