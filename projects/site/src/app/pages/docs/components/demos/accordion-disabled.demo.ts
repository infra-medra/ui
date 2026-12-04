import { Component } from '@angular/core';
import { AccordionComponent, AccordionTabComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-accordion-disabled-demo',
  imports: [AccordionComponent, AccordionTabComponent],
  templateUrl: './accordion-disabled.demo.html',
})
export class AccordionDisabledDemo {}
