import { Component, signal } from '@angular/core';
import { ChipComponent } from '@medra.dev/ui';

interface IconChipItem {
  label: string;
  icon: string;
}

@Component({
  selector: 'app-chip-icon-demo',
  imports: [ChipComponent],
  templateUrl: './chip-icon.demo.html',
})
export class ChipIconDemo {
  protected readonly items = signal<IconChipItem[]>([
    { label: 'Design', icon: 'fa-solid fa-star' },
    { label: 'Frontend', icon: 'fa-solid fa-tag' },
    { label: 'Testing', icon: 'fa-solid fa-circle-check' },
  ]);

  protected removeItem(label: string): void {
    this.items.update((list) => list.filter((item) => item.label !== label));
  }
}
