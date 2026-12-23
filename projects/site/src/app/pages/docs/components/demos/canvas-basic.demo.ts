import { Component } from '@angular/core';
import { CanvasComponent } from '@medra.dev/ui';

interface Card {
  readonly id: string;
  readonly title: string;
  readonly note: string;
  readonly x: number;
  readonly y: number;
}

@Component({
  selector: 'app-canvas-basic-demo',
  imports: [CanvasComponent],
  templateUrl: './canvas-basic.demo.html',
})
export class CanvasBasicDemo {
  protected readonly cards: readonly Card[] = [
    { id: 'brief', title: 'Brief', note: 'Goals and constraints', x: 80, y: 80 },
    { id: 'research', title: 'Research', note: 'Interviews and audits', x: 420, y: 140 },
    { id: 'concepts', title: 'Concepts', note: 'Three directions', x: 760, y: 60 },
    { id: 'review', title: 'Design review', note: 'Pick a direction', x: 1080, y: 220 },
    { id: 'build', title: 'Build', note: 'Ship in slices', x: 420, y: 480 },
    { id: 'launch', title: 'Launch', note: 'Roll out and measure', x: 900, y: 560 },
  ];
}
