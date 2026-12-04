import { Component, signal } from '@angular/core';
import { PickListComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-pick-list-drag-drop-demo',
  imports: [PickListComponent],
  templateUrl: './pick-list-drag-drop.demo.html',
})
export class PickListDragDropDemo {
  protected readonly backlog = signal(['Write release notes', 'Update the changelog', 'Tag the release', 'Announce on the blog']);
  protected readonly sprint = signal(['Fix the login redirect']);
}
