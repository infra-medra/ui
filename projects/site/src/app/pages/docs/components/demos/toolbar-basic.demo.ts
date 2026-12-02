import { Component, signal } from '@angular/core';
import {
  ButtonDirective,
  IconComponent,
  IconFieldComponent,
  IconFieldIconDirective,
  InputTextDirective,
  ToolbarCenterDirective,
  ToolbarComponent,
  ToolbarEndDirective,
  ToolbarStartDirective,
} from '@medra.dev/ui';

@Component({
  selector: 'app-toolbar-basic-demo',
  imports: [
    ButtonDirective,
    IconComponent,
    IconFieldComponent,
    IconFieldIconDirective,
    InputTextDirective,
    ToolbarCenterDirective,
    ToolbarComponent,
    ToolbarEndDirective,
    ToolbarStartDirective,
  ],
  templateUrl: './toolbar-basic.demo.html',
})
export class ToolbarBasicDemo {
  protected readonly fileActions = [
    { label: 'New', icon: 'document-plus' },
    { label: 'Open', icon: 'folder' },
    { label: 'Upload', icon: 'arrow-up-tray' },
  ];
  protected readonly lastAction = signal<string | null>(null);
}
