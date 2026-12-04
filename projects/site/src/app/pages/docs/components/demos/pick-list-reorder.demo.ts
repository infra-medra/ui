import { Component, signal } from '@angular/core';
import { PickListComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-pick-list-reorder-demo',
  imports: [PickListComponent],
  templateUrl: './pick-list-reorder.demo.html',
})
export class PickListReorderDemo {
  protected readonly topics = signal(['Hiring update', 'Budget review']);
  protected readonly agenda = signal(['Welcome', 'Roadmap', 'Demos', 'Questions']);
  protected readonly lastReorder = signal('No reorder yet.');

  protected onReorder(list: string, moved: readonly string[]): void {
    this.lastReorder.set(`${list} reordered: ${moved.join(', ')}`);
  }
}
