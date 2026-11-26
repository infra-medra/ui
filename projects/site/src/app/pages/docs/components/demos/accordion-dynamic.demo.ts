import { Component, signal } from '@angular/core';
import { AccordionComponent, AccordionTabComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-accordion-dynamic-demo',
  imports: [AccordionComponent, AccordionTabComponent],
  templateUrl: './accordion-dynamic.demo.html',
})
export class AccordionDynamicDemo {
  protected readonly tabs = signal([
    { title: 'Title 1', content: 'Dynamic Content 1' },
    { title: 'Title 2', content: 'Dynamic Content 2' },
    { title: 'Title 3', content: 'Dynamic Content 3' },
  ]);
}
