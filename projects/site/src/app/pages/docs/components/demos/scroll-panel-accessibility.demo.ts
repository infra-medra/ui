import { Component } from '@angular/core';
import { ScrollPanelComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-scroll-panel-accessibility-demo',
  imports: [ScrollPanelComponent],
  templateUrl: './scroll-panel-accessibility.demo.html',
})
export class ScrollPanelAccessibilityDemo {
  protected readonly notes = [
    'Launch moves to Tuesday so support can prepare.',
    'Ana updates the pricing page before Friday.',
    'The mobile beta opens to 200 more testers.',
    'Design review for the new checkout next week.',
    'Marta checks the translations for the release notes.',
    'Next sync on Thursday at 10:00.',
  ];
}
