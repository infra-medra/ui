import { Component, computed, signal } from '@angular/core';
import { ButtonDirective, DockComponent, type DockPosition, type MenuItem } from '@medra.dev/ui';

const PLACEMENT: Record<DockPosition, string> = {
  bottom: 'absolute bottom-3 left-1/2 -translate-x-1/2',
  top: 'absolute top-3 left-1/2 -translate-x-1/2',
  left: 'absolute left-3 top-1/2 -translate-y-1/2',
  right: 'absolute right-3 top-1/2 -translate-y-1/2',
};

@Component({
  selector: 'app-dock-basic-demo',
  imports: [ButtonDirective, DockComponent],
  templateUrl: './dock-basic.demo.html',
})
export class DockBasicDemo {
  protected readonly positions: { label: string; value: DockPosition }[] = [
    { label: 'Bottom', value: 'bottom' },
    { label: 'Top', value: 'top' },
    { label: 'Left', value: 'left' },
    { label: 'Right', value: 'right' },
  ];
  protected readonly position = signal<DockPosition>('bottom');
  protected readonly placement = computed(() => PLACEMENT[this.position()]);
  protected readonly lastAction = signal('No app opened yet.');

  protected readonly items: MenuItem[] = [
    { label: 'Mail', icon: 'fa-solid fa-envelope', command: () => this.lastAction.set('Opened: Mail') },
    { label: 'Calendar', icon: 'fa-solid fa-calendar', command: () => this.lastAction.set('Opened: Calendar') },
    { label: 'Photos', icon: 'fa-solid fa-image', command: () => this.lastAction.set('Opened: Photos') },
    {
      label: 'Settings',
      icon: 'fa-solid fa-gear',
      command: () => this.lastAction.set('Opened: Settings'),
    },
  ];
}
