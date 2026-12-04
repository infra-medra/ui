import { Component, signal } from '@angular/core';
import { ButtonDirective, CardComponent, CardFooterDirective } from '@medra.dev/ui';

@Component({
  selector: 'app-card-footer-demo',
  imports: [ButtonDirective, CardComponent, CardFooterDirective],
  templateUrl: './card-footer.demo.html',
})
export class CardFooterDemo {
  protected readonly upgraded = signal(false);
}
