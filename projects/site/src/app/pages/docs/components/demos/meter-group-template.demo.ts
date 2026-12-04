import { Component } from '@angular/core';
import { IconComponent, MeterGroupComponent, type MeterItem } from '@medra.dev/ui';

@Component({
  selector: 'app-meter-group-template-demo',
  imports: [MeterGroupComponent, IconComponent],
  templateUrl: './meter-group-template.demo.html',
})
export class MeterGroupTemplateDemo {
  protected readonly items: MeterItem[] = [
    { label: 'Photos', value: 40, severity: 'info', icon: 'fa-solid fa-image' },
    { label: 'Documents', value: 20, severity: 'success', icon: 'fa-solid fa-file-lines' },
  ];

  protected total(items: readonly MeterItem[]): number {
    return items.reduce((sum, item) => sum + item.value, 0);
  }
}
