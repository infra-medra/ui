import { Component } from '@angular/core';
import { CanvasComponent, type CanvasMinimapItem } from '@medra.dev/ui';

interface Tile {
  readonly id: number;
  readonly x: number;
  readonly y: number;
  readonly selected: boolean;
}

const COLUMNS = 8;
const TILE_WIDTH = 208;
const TILE_HEIGHT = 72;
const GAP = 40;

@Component({
  selector: 'app-canvas-minimap-demo',
  imports: [CanvasComponent],
  templateUrl: './canvas-minimap.demo.html',
})
export class CanvasMinimapDemo {
  protected readonly tiles: readonly Tile[] = Array.from({ length: 40 }, (_, id) => ({
    id,
    x: (id % COLUMNS) * (TILE_WIDTH + GAP),
    y: Math.floor(id / COLUMNS) * (TILE_HEIGHT + GAP),
    selected: id === 13,
  }));

  protected readonly items: readonly CanvasMinimapItem[] = this.tiles.map((tile) => ({
    x: tile.x,
    y: tile.y,
    width: TILE_WIDTH,
    height: TILE_HEIGHT,
    ...(tile.selected ? { state: 'selected' as const } : {}),
  }));

  protected readonly width = COLUMNS * (TILE_WIDTH + GAP);
  protected readonly height = Math.ceil(this.tiles.length / COLUMNS) * (TILE_HEIGHT + GAP);
}
