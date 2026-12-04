import { Component } from '@angular/core';
import { AvatarComponent, AvatarGroupComponent } from '@medra.dev/ui';
import { CAMILA_PHOTO, DIEGO_PHOTO, LARA_PHOTO } from './avatar-demo-images';

@Component({
  selector: 'app-avatar-avatar-group-demo',
  imports: [AvatarComponent, AvatarGroupComponent],
  templateUrl: './avatar-avatar-group.demo.html',
})
export class AvatarAvatarGroupDemo {
  protected readonly camilaPhoto = CAMILA_PHOTO;
  protected readonly diegoPhoto = DIEGO_PHOTO;
  protected readonly laraPhoto = LARA_PHOTO;
}
