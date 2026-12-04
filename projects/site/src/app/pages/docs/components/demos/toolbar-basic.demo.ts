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
    { label: 'New', icon: 'fa-solid fa-file-circle-plus' },
    { label: 'Open', icon: 'fa-solid fa-folder' },
    { label: 'Upload', icon: 'fa-solid fa-upload' },
  ];
  protected readonly lastAction = signal<string | null>(null);
}
