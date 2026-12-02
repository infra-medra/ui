import { Component } from '@angular/core';
import { ScrollPanelComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-scroll-panel-keyboard-step-demo',
  imports: [ScrollPanelComponent],
  templateUrl: './scroll-panel-keyboard-step.demo.html',
})
export class ScrollPanelKeyboardStepDemo {
  protected readonly clauses = [
    'You can use the service for personal and business projects.',
    'Keep your password private and tell us if someone else uses your account.',
    'Do not upload content you do not have the right to share.',
    'We may change these terms and will tell you by email at least 30 days before.',
    'You can close your account at any time from the settings page.',
    'We keep backups for 30 days after an account is closed.',
    'Paid plans renew every month until you cancel them.',
    'Refunds are available within 14 days of a payment.',
    'These terms follow the law of the country where you live.',
  ];
}
