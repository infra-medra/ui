import { Component, signal } from '@angular/core';
import { ButtonDirective, PanelComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-panel-controlled-demo',
  imports: [ButtonDirective, PanelComponent],
  templateUrl: './panel-controlled.demo.html',
})
export class PanelControlledDemo {
  protected readonly collapsed = signal(false);
  /** Fed by `afterToggle`, which fires only for toggles made in the panel, not by the buttons above. */
  protected readonly lastPanelToggle = signal<'opened' | 'closed' | null>(null);
}
