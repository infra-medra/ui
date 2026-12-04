import { Component } from '@angular/core';
import { MeterGroupComponent, type MeterItem } from '@medra.dev/ui';

@Component({
  selector: 'app-meter-group-accessibility-demo',
  imports: [MeterGroupComponent],
  templateUrl: './meter-group-accessibility.demo.html',
})
export class MeterGroupAccessibilityDemo {
  protected readonly items: MeterItem[] = [
    { label: 'CPU', value: 45, severity: 'warn' },
    { label: 'Memory', value: 30, severity: 'info' },
  ];
}
