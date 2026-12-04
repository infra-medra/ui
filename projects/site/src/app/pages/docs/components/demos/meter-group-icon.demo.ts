import { Component } from '@angular/core';
import { MeterGroupComponent, type MeterItem } from '@medra.dev/ui';

@Component({
  selector: 'app-meter-group-icon-demo',
  imports: [MeterGroupComponent],
  templateUrl: './meter-group-icon.demo.html',
})
export class MeterGroupIconDemo {
  protected readonly items: MeterItem[] = [
    { label: 'Apps', value: 16, severity: 'primary', icon: 'fa-solid fa-tag' },
    { label: 'Messages', value: 8, severity: 'warn', icon: 'fa-solid fa-comment-dots' },
    { label: 'Media', value: 24, severity: 'info', icon: 'fa-solid fa-image' },
    { label: 'System', value: 10, severity: 'secondary', icon: 'fa-solid fa-folder' },
  ];
}
