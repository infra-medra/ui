import { Component } from '@angular/core';
import { ButtonDirective, CheckboxComponent, PopoverComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-popover-dismissable-demo',
  imports: [ButtonDirective, CheckboxComponent, PopoverComponent],
  templateUrl: './popover-dismissable.demo.html',
})
export class PopoverDismissableDemo {}
