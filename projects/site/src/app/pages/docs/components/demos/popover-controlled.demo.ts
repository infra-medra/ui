import { Component } from '@angular/core';
import { ButtonDirective, PopoverComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-popover-controlled-demo',
  imports: [ButtonDirective, PopoverComponent],
  templateUrl: './popover-controlled.demo.html',
})
export class PopoverControlledDemo {}
