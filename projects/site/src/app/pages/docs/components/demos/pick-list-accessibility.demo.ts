import { Component, signal } from '@angular/core';
import { PickListComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-pick-list-accessibility-demo',
  imports: [PickListComponent],
  templateUrl: './pick-list-accessibility.demo.html',
})
export class PickListAccessibilityDemo {
  protected readonly available = signal([
    { name: 'Lena Ortiz' },
    { name: 'Chidi Okafor' },
    { name: 'Yuki Tanaka' },
  ]);

  protected readonly assigned = signal([{ name: 'Marta Kowalski' }]);
}
