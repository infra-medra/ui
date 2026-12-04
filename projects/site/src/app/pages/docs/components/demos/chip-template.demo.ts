import { Component, signal } from '@angular/core';
import { ChipComponent, IconComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-chip-template-demo',
  imports: [ChipComponent, IconComponent],
  templateUrl: './chip-template.demo.html',
})
export class ChipTemplateDemo {
  protected readonly showFirst = signal(true);

  protected dismissFirst(): void {
    this.showFirst.set(false);
  }
}
