import { Component } from '@angular/core';
import { MeterGroupComponent, type MeterItem } from '@medra.dev/ui';

@Component({
  selector: 'app-meter-group-basic-demo',
  imports: [MeterGroupComponent],
  templateUrl: './meter-group-basic.demo.html',
})
export class MeterGroupBasicDemo {
  protected readonly items: MeterItem[] = [{ label: 'Space used', value: 35, severity: 'primary' }];
}
