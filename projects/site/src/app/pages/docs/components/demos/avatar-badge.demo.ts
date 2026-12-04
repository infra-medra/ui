import { Component } from '@angular/core';
import { AvatarComponent, OverlayBadgeComponent } from '@medra.dev/ui';
import { CAMILA_PHOTO } from './avatar-demo-images';

@Component({
  selector: 'app-avatar-badge-demo',
  imports: [AvatarComponent, OverlayBadgeComponent],
  templateUrl: './avatar-badge.demo.html',
})
export class AvatarBadgeDemo {
  protected readonly camilaPhoto = CAMILA_PHOTO;
}
