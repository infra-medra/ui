import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RatingComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-rating-readonly-demo',
  imports: [FormsModule, RatingComponent],
  templateUrl: './rating-readonly.demo.html',
})
export class RatingReadonlyDemo {}
