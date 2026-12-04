import { Component } from '@angular/core';
import { AvatarComponent } from '@medra.dev/ui';
import { CAMILA_PHOTO } from './avatar-demo-images';

@Component({
  selector: 'app-avatar-accessibility-demo',
  imports: [AvatarComponent],
  templateUrl: './avatar-accessibility.demo.html',
})
export class AvatarAccessibilityDemo {
  protected readonly camilaPhoto = CAMILA_PHOTO;
}
