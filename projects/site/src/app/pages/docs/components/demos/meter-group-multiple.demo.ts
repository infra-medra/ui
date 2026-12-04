import { Component } from '@angular/core';
import { MeterGroupComponent, type MeterItem } from '@medra.dev/ui';

@Component({
  selector: 'app-meter-group-multiple-demo',
  imports: [MeterGroupComponent],
  templateUrl: './meter-group-multiple.demo.html',
})
export class MeterGroupMultipleDemo {
  protected readonly storage: MeterItem[] = [
    { label: 'Photos', value: 42, severity: 'info' },
    { label: 'Videos', value: 28, severity: 'help' },
    { label: 'Documents', value: 11, severity: 'success' },
    { label: 'Other', value: 6, severity: 'secondary' },
  ];

  protected readonly autoPalette: MeterItem[] = [
    { label: 'Code', value: 30 },
    { label: 'Tests', value: 25 },
    { label: 'Assets', value: 15 },
  ];
}
