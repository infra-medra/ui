import { Component } from '@angular/core';
import { InlineMessageComponent, InputTextDirective } from '@medra.dev/ui';

@Component({
  selector: 'app-inline-message-form-demo',
  imports: [InlineMessageComponent, InputTextDirective],
  templateUrl: './inline-message-form.demo.html',
})
export class InlineMessageFormDemo {}
