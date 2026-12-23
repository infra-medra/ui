import { Component, ElementRef, viewChild } from '@angular/core';
import { ButtonDirective, CanvasComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-canvas-programmatic-demo',
  imports: [CanvasComponent, ButtonDirective],
  templateUrl: './canvas-programmatic.demo.html',
})
export class CanvasProgrammaticDemo {
  private readonly canvas = viewChild.required(CanvasComponent);
  private readonly launch = viewChild.required<ElementRef<HTMLElement>>('launch');

  protected focusLaunch(): void {
    this.canvas().focus(this.launch().nativeElement, { scale: 1 });
  }

  protected fit(): void {
    this.canvas().fit();
  }

  protected reset(): void {
    this.canvas().reset();
  }
}
