import { Component, signal } from '@angular/core';
import { ButtonDirective, IconComponent, OverlayBadgeComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-overlay-badge-hidden-demo',
  imports: [OverlayBadgeComponent, IconComponent, ButtonDirective],
  templateUrl: './overlay-badge-hidden.demo.html',
})
export class OverlayBadgeHiddenDemo {
  protected readonly isHidden = signal(false);

  protected toggle(): void {
    this.isHidden.update((value) => !value);
  }
}
