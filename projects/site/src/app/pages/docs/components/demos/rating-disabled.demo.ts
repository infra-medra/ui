import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RatingComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-rating-disabled-demo',
  imports: [FormsModule, RatingComponent],
  templateUrl: './rating-disabled.demo.html',
})
export class RatingDisabledDemo {}
