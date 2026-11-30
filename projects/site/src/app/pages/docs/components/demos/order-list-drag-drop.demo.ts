import { Component, signal } from '@angular/core';
import { OrderListComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-order-list-drag-drop-demo',
  imports: [OrderListComponent],
  templateUrl: './order-list-drag-drop.demo.html',
})
export class OrderListDragDropDemo {
  protected readonly tasks = signal(['Freeze the release branch', 'Update the changelog', 'Tag the release', 'Publish packages', 'Announce the release']);
  protected readonly log = signal('Drag a task to reorder the checklist.');

  protected onReorder(moved: readonly string[]): void {
    this.log.set(`Moved: ${moved.join(', ')}`);
  }
}
