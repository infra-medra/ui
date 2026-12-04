import { Component } from '@angular/core';
import { IconComponent, SpeedDialComponent, type MenuItem } from '@medra.dev/ui';

@Component({
  selector: 'app-speed-dial-template-demo',
  imports: [IconComponent, SpeedDialComponent],
  templateUrl: './speed-dial-template.demo.html',
})
export class SpeedDialTemplateDemo {
  protected readonly items: MenuItem[] = [
    { label: 'Document', icon: 'fa-solid fa-file-lines' },
    { label: 'Image', icon: 'fa-solid fa-image' },
    { label: 'Note', icon: 'fa-solid fa-pen-to-square' },
  ];
}
