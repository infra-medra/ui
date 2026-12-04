import { Component } from '@angular/core';
import { ButtonDirective, PopoverComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-popover-focus-demo',
  imports: [ButtonDirective, PopoverComponent],
  templateUrl: './popover-focus.demo.html',
})
export class PopoverFocusDemo {}
