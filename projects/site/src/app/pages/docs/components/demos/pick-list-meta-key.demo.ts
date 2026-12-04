import { Component, signal } from '@angular/core';
import { PickListComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-pick-list-meta-key-demo',
  imports: [PickListComponent],
  templateUrl: './pick-list-meta-key.demo.html',
})
export class PickListMetaKeyDemo {
  protected readonly backlog = signal(['Audit color contrast', 'Add keyboard shortcuts', 'Write migration guide', 'Profile the build']);
  protected readonly planned = signal<string[]>([]);
}
