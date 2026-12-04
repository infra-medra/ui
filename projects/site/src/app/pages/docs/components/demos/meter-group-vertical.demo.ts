import { Component } from '@angular/core';
import { MeterGroupComponent, type MeterItem } from '@medra.dev/ui';

@Component({
  selector: 'app-meter-group-vertical-demo',
  imports: [MeterGroupComponent],
  templateUrl: './meter-group-vertical.demo.html',
})
export class MeterGroupVerticalDemo {
  protected readonly storage: MeterItem[] = [
    { label: 'Photos', value: 42, severity: 'info', icon: 'fa-solid fa-image' },
    { label: 'Videos', value: 28, severity: 'help', icon: 'fa-solid fa-video' },
    { label: 'Documents', value: 11, severity: 'success', icon: 'fa-solid fa-file-lines' },
  ];
}
