import { Component } from '@angular/core';
import { MeterGroupComponent, type MeterItem } from '@medra.dev/ui';

@Component({
  selector: 'app-meter-group-size-demo',
  imports: [MeterGroupComponent],
  templateUrl: './meter-group-size.demo.html',
})
export class MeterGroupSizeDemo {
  protected readonly items: MeterItem[] = [
    { label: 'Photos', value: 35, severity: 'info' },
    { label: 'Videos', value: 25, severity: 'help' },
  ];
}
