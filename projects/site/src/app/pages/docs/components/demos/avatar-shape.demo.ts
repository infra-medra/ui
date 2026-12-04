import { Component } from '@angular/core';
import { AvatarComponent } from '@medra.dev/ui';
import { CAMILA_PHOTO } from './avatar-demo-images';

@Component({
  selector: 'app-avatar-shape-demo',
  imports: [AvatarComponent],
  templateUrl: './avatar-shape.demo.html',
})
export class AvatarShapeDemo {
  protected readonly camilaPhoto = CAMILA_PHOTO;
}
