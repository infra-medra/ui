import { Component } from '@angular/core';
import { AvatarComponent, AvatarGroupComponent } from '@medra.dev/ui';
import { CAMILA_PHOTO, DIEGO_PHOTO } from './avatar-demo-images';

@Component({
  selector: 'app-avatar-group-accessibility-demo',
  imports: [AvatarComponent, AvatarGroupComponent],
  templateUrl: './avatar-group-accessibility.demo.html',
})
export class AvatarGroupAccessibilityDemo {
  protected readonly camilaPhoto = CAMILA_PHOTO;
  protected readonly diegoPhoto = DIEGO_PHOTO;
}
