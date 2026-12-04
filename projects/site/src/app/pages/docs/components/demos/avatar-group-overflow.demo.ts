import { Component } from '@angular/core';
import { AvatarComponent, AvatarGroupComponent } from '@medra.dev/ui';
import { CAMILA_PHOTO, DIEGO_PHOTO } from './avatar-demo-images';

@Component({
  selector: 'app-avatar-group-overflow-demo',
  imports: [AvatarComponent, AvatarGroupComponent],
  templateUrl: './avatar-group-overflow.demo.html',
})
export class AvatarGroupOverflowDemo {
  protected readonly camilaPhoto = CAMILA_PHOTO;
  protected readonly diegoPhoto = DIEGO_PHOTO;
}
