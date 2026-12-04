import { Component, signal } from '@angular/core';
import { AccordionComponent, AccordionTabComponent, ButtonDirective } from '@medra.dev/ui';

@Component({
  selector: 'app-accordion-controlled-demo',
  imports: [AccordionComponent, AccordionTabComponent, ButtonDirective],
  templateUrl: './accordion-controlled.demo.html',
})
export class AccordionControlledDemo {
  protected readonly activeIndex = signal<number | null>(0);
}
