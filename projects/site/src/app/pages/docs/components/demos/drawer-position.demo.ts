import { Component, signal } from '@angular/core';
import { ButtonDirective, DrawerComponent, type DrawerPosition } from '@medra.dev/ui';

@Component({
  selector: 'app-drawer-position-demo',
  imports: [ButtonDirective, DrawerComponent],
  templateUrl: './drawer-position.demo.html',
})
export class DrawerPositionDemo {
  protected readonly positions: readonly {
    readonly value: DrawerPosition;
    readonly label: string;
  }[] = [
    { value: 'left', label: 'Left' },
    { value: 'right', label: 'Right' },
    { value: 'top', label: 'Top' },
    { value: 'bottom', label: 'Bottom' },
  ];
  protected readonly position = signal<DrawerPosition>('left');
  protected readonly visible = signal(false);

  protected open(position: DrawerPosition): void {
    this.position.set(position);
    this.visible.set(true);
  }
}
