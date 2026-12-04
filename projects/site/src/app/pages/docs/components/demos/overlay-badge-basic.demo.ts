import { Component } from '@angular/core';
import { AvatarComponent, IconComponent, OverlayBadgeComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-overlay-badge-basic-demo',
  imports: [OverlayBadgeComponent, IconComponent, AvatarComponent],
  templateUrl: './overlay-badge-basic.demo.html',
})
export class OverlayBadgeBasicDemo {}
