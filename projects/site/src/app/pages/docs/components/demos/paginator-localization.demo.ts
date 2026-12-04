import { Component, signal } from '@angular/core';
import { PaginatorComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-paginator-localization-demo',
  imports: [PaginatorComponent],
  templateUrl: './paginator-localization.demo.html',
})
export class PaginatorLocalizationDemo {
  protected readonly first = signal(0);
}
