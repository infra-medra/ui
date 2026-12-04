import { Component } from '@angular/core';
import { IconComponent, OverlayBadgeComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-badge-overlay-demo',
  imports: [OverlayBadgeComponent, IconComponent],
  templateUrl: './badge-overlay.demo.html',
})
export class BadgeOverlayDemo {}
