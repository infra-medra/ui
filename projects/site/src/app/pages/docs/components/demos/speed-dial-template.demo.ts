import { Component } from '@angular/core';
import { IconComponent, SpeedDialComponent, type MenuItem } from '@medra.dev/ui';

@Component({
  selector: 'app-speed-dial-template-demo',
  imports: [IconComponent, SpeedDialComponent],
  templateUrl: './speed-dial-template.demo.html',
})
export class SpeedDialTemplateDemo {
  protected readonly items: MenuItem[] = [
    { label: 'Document', icon: 'document-text' },
    { label: 'Image', icon: 'photo' },
    { label: 'Note', icon: 'pencil-square' },
  ];
}
