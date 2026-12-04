import { Component } from '@angular/core';
import {
  AvatarComponent,
  ToolbarComponent,
  ToolbarEndDirective,
  ToolbarStartDirective,
} from '@medra.dev/ui';

@Component({
  selector: 'app-toolbar-custom-demo',
  imports: [AvatarComponent, ToolbarComponent, ToolbarEndDirective, ToolbarStartDirective],
  templateUrl: './toolbar-custom.demo.html',
})
export class ToolbarCustomDemo {
  protected readonly links = ['Product', 'Pricing', 'Docs'];
}
