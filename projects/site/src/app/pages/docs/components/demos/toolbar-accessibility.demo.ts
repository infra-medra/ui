import { Component, signal } from '@angular/core';
import {
  ButtonDirective,
  IconComponent,
  ToolbarComponent,
  ToolbarEndDirective,
  ToolbarStartDirective,
} from '@medra.dev/ui';

@Component({
  selector: 'app-toolbar-accessibility-demo',
  imports: [
    ButtonDirective,
    IconComponent,
    ToolbarComponent,
    ToolbarEndDirective,
    ToolbarStartDirective,
  ],
  templateUrl: './toolbar-accessibility.demo.html',
})
export class ToolbarAccessibilityDemo {
  protected readonly styles = [
    { label: 'Bold', icon: 'fa-solid fa-bold' },
    { label: 'Italic', icon: 'fa-solid fa-italic' },
    { label: 'Underline', icon: 'fa-solid fa-underline' },
  ];
  protected readonly active = signal<string[]>([]);

  protected toggle(label: string): void {
    this.active.update((list) =>
      list.includes(label) ? list.filter((item) => item !== label) : [...list, label],
    );
  }
}
