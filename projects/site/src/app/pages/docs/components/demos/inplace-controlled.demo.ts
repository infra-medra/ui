import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  ButtonDirective,
  InplaceComponent,
  InplaceContentDirective,
  InplaceDisplayDirective,
  InputTextDirective,
} from '@medra.dev/ui';

@Component({
  selector: 'app-inplace-controlled-demo',
  imports: [
    FormsModule,
    ButtonDirective,
    InplaceComponent,
    InplaceContentDirective,
    InplaceDisplayDirective,
    InputTextDirective,
  ],
  templateUrl: './inplace-controlled.demo.html',
})
export class InplaceControlledDemo {
  protected readonly name = signal('Jane Doe');
  /** The value being edited; copied from `name` on opening and only written back by Save. */
  protected readonly draft = signal('');

  protected save(inplace: InplaceComponent): void {
    this.name.set(this.draft());
    inplace.close();
  }
}
