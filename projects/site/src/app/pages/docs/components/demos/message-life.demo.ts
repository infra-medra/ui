import { Component, signal } from '@angular/core';
import { ButtonDirective, MessageComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-message-life-demo',
  imports: [ButtonDirective, MessageComponent],
  templateUrl: './message-life.demo.html',
})
export class MessageLifeDemo {
  protected readonly visible = signal(false);
}
