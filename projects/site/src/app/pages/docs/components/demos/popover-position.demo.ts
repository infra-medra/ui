import { Component } from '@angular/core';
import type { ConnectedPosition } from '@angular/cdk/overlay';
import { ButtonDirective, PopoverComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-popover-position-demo',
  imports: [ButtonDirective, PopoverComponent],
  templateUrl: './popover-position.demo.html',
})
export class PopoverPositionDemo {
  protected readonly toTheRight: ConnectedPosition[] = [
    { originX: 'end', originY: 'center', overlayX: 'start', overlayY: 'center', offsetX: 8 },
    { originX: 'start', originY: 'center', overlayX: 'end', overlayY: 'center', offsetX: -8 },
  ];
}
