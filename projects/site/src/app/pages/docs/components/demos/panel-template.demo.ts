import { Component, signal } from '@angular/core';
import {
  AvatarComponent,
  ButtonDirective,
  IconComponent,
  PanelComponent,
  PanelFooterDirective,
  PanelHeaderDirective,
  PanelIconsDirective,
} from '@medra.dev/ui';

@Component({
  selector: 'app-panel-template-demo',
  imports: [
    AvatarComponent,
    ButtonDirective,
    IconComponent,
    PanelComponent,
    PanelFooterDirective,
    PanelHeaderDirective,
    PanelIconsDirective,
  ],
  templateUrl: './panel-template.demo.html',
})
export class PanelTemplateDemo {
  protected readonly status = signal('No action yet');
}
