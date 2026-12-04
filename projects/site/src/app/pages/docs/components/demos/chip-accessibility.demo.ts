import { Component, signal } from '@angular/core';
import { ChipComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-chip-accessibility-demo',
  imports: [ChipComponent],
  templateUrl: './chip-accessibility.demo.html',
})
export class ChipAccessibilityDemo {
  protected readonly tags = signal(['Angular', 'TypeScript']);

  protected removeTag(tag: string): void {
    this.tags.update((list) => list.filter((item) => item !== tag));
  }
}
