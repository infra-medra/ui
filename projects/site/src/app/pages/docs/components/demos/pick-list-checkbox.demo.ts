import { Component, signal } from '@angular/core';
import { PickListComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-pick-list-checkbox-demo',
  imports: [PickListComponent],
  templateUrl: './pick-list-checkbox.demo.html',
})
export class PickListCheckboxDemo {
  protected readonly available = signal(['Lena Ortiz', 'Hassan Ibrahim', 'Chidi Okafor', 'Yuki Tanaka']);
  protected readonly assigned = signal(['Marta Kowalski']);
}
