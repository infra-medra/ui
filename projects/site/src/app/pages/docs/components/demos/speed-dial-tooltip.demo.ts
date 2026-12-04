import { Component } from '@angular/core';
import { SpeedDialComponent, type MenuItem } from '@medra.dev/ui';

@Component({
  selector: 'app-speed-dial-tooltip-demo',
  imports: [SpeedDialComponent],
  templateUrl: './speed-dial-tooltip.demo.html',
})
export class SpeedDialTooltipDemo {
  protected readonly items: MenuItem[] = [
    { label: 'Upload', icon: 'fa-solid fa-upload' },
    { label: 'Download', icon: 'fa-solid fa-download' },
    { label: 'Duplicate', icon: 'fa-regular fa-copy' },
  ];
}
