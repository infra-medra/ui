import { Component } from '@angular/core';
import { AvatarComponent } from '@medra.dev/ui';
import { CAMILA_PHOTO, DIEGO_PHOTO } from './avatar-demo-images';

@Component({
  selector: 'app-avatar-image-demo',
  imports: [AvatarComponent],
  templateUrl: './avatar-image.demo.html',
})
export class AvatarImageDemo {
  protected readonly camilaPhoto = CAMILA_PHOTO;
  protected readonly diegoPhoto = DIEGO_PHOTO;
  /** Deliberately unreachable — demonstrates automatic fallback to initials/icon. */
  protected readonly brokenImageUrl = '/missing-avatar.png';
}
