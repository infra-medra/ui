import { Component } from '@angular/core';
import { IconComponent, ImageComponent } from '@medra.dev/ui';
import { COAST } from './image-scenes';

@Component({
  selector: 'app-image-template-demo',
  imports: [IconComponent, ImageComponent],
  templateUrl: './image-template.demo.html',
})
export class ImageTemplateDemo {
  protected readonly coast = COAST;
}
