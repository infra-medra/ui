import { Component, computed, signal } from '@angular/core';
import { SplitterComponent, SplitterGutterComponent, SplitterPanelComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-splitter-events-demo',
  imports: [SplitterComponent, SplitterGutterComponent, SplitterPanelComponent],
  templateUrl: './splitter-events.demo.html',
})
export class SplitterEventsDemo {
  protected readonly moving = signal('');
  protected readonly ended = signal('');
  protected readonly moveText = computed(() =>
    this.moving() ? `Moving: ${this.moving()}` : 'Not moved yet',
  );
  protected readonly endText = computed(() =>
    this.ended() ? `Last resize: ${this.ended()}` : 'No resize yet',
  );

  protected format(sizes: readonly number[]): string {
    return sizes.map((size) => `${Math.round(size)}%`).join(' / ');
  }
}
