import { Component, signal } from '@angular/core';
import { ImageComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-image-fallback-demo',
  imports: [ImageComponent],
  templateUrl: './image-fallback.demo.html',
})
export class ImageFallbackDemo {
  // Intentionally missing file, to show the fallback.
  protected readonly missing = '/missing-team-photo.png';
  protected readonly status = signal('Loading…');
}
