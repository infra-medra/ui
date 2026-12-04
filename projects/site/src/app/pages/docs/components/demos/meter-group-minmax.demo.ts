import { Component } from '@angular/core';
import { MeterGroupComponent, type MeterItem } from '@medra.dev/ui';

@Component({
  selector: 'app-meter-group-minmax-demo',
  imports: [MeterGroupComponent],
  templateUrl: './meter-group-minmax.demo.html',
})
export class MeterGroupMinmaxDemo {
  protected readonly items: MeterItem[] = [{ label: 'Used', value: 120, severity: 'info' }];
}
