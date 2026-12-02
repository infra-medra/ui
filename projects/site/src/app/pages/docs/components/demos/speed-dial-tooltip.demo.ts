import { Component } from '@angular/core';
import { SpeedDialComponent, type MenuItem } from '@medra.dev/ui';

@Component({
  selector: 'app-speed-dial-tooltip-demo',
  imports: [SpeedDialComponent],
  templateUrl: './speed-dial-tooltip.demo.html',
})
export class SpeedDialTooltipDemo {
  protected readonly items: MenuItem[] = [
    { label: 'Upload', icon: 'arrow-up-tray' },
    { label: 'Download', icon: 'arrow-down-tray' },
    { label: 'Duplicate', icon: 'document-duplicate' },
  ];
}
