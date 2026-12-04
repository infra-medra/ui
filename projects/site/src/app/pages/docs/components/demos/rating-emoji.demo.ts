import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RatingComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-rating-emoji-demo',
  imports: [FormsModule, RatingComponent],
  templateUrl: './rating-emoji.demo.html',
})
export class RatingEmojiDemo {
  protected readonly value = signal<number | null>(3);
}
