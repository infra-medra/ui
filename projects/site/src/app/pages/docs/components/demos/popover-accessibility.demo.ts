import { Component, signal } from '@angular/core';
import { ButtonDirective, PopoverComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-popover-accessibility-demo',
  imports: [ButtonDirective, PopoverComponent],
  templateUrl: './popover-accessibility.demo.html',
})
export class PopoverAccessibilityDemo {
  protected readonly open = signal(false);
  protected readonly teams = ['Platform', 'Payments', 'Growth'];
}
