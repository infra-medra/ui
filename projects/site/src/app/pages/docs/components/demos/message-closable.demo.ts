import { Component, signal } from '@angular/core';
import { ButtonDirective, MessageComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-message-closable-demo',
  imports: [ButtonDirective, MessageComponent],
  templateUrl: './message-closable.demo.html',
})
export class MessageClosableDemo {
  protected readonly visible = signal(true);
}
