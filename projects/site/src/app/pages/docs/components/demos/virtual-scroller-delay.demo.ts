import { Component, signal } from '@angular/core';
import {
  SkeletonComponent,
  VirtualScrollerComponent,
  type VirtualScrollerLazyLoadEvent,
} from '@medra.dev/ui';

interface Reading {
  readonly label: string;
  readonly value: string;
}

const TOTAL = 1000;

function reading(index: number): Reading {
  return {
    label: `Reading ${(index + 1).toString().padStart(4, '0')}`,
    value: `${(18 + ((index * 37) % 90) / 10).toFixed(1)} °C`,
  };
}

@Component({
  selector: 'app-virtual-scroller-delay-demo',
  imports: [VirtualScrollerComponent, SkeletonComponent],
  templateUrl: './virtual-scroller-delay.demo.html',
})
export class VirtualScrollerDelayDemo {
  protected readonly readings = signal<(Reading | null)[]>(
    Array.from({ length: TOTAL }, () => null),
  );
  protected readonly requests = signal(0);

  protected onLazyLoad({ first, last }: VirtualScrollerLazyLoadEvent): void {
    this.requests.update((count) => count + 1);
    // Simulates a sensor service answering one block of readings.
    setTimeout(() => {
      this.readings.update((current) => {
        const next = [...current];
        for (let index = first; index < last; index++) {
          next[index] = reading(index);
        }
        return next;
      });
    }, 200);
  }
}
