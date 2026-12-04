import { Component } from '@angular/core';
import { MeterGroupComponent, type MeterItem } from '@medra.dev/ui';

@Component({
  selector: 'app-meter-group-label-demo',
  imports: [MeterGroupComponent],
  templateUrl: './meter-group-label.demo.html',
})
export class MeterGroupLabelDemo {
  protected readonly items: MeterItem[] = [
    { label: 'Apps', value: 16, severity: 'info' },
    { label: 'Media', value: 24, severity: 'help' },
    { label: 'System', value: 12, severity: 'success' },
  ];
}
