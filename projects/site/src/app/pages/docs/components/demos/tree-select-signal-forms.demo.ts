import { Component, signal } from '@angular/core';
import { FormField, form, validate } from '@angular/forms/signals';
import { ButtonDirective, TreeSelectComponent, type TreeNode } from '@medra.dev/ui';

@Component({
  selector: 'app-tree-select-signal-forms-demo',
  imports: [FormField, TreeSelectComponent, ButtonDirective],
  templateUrl: './tree-select-signal-forms.demo.html',
})
export class TreeSelectSignalFormsDemo {
  protected readonly bins: TreeNode[] = [
    {
      label: 'Warehouse A',
      children: [{ label: 'Bin 12' }, { label: 'Bin 13' }],
    },
  ];

  protected readonly model = signal<{ location: TreeNode | null }>({ location: null });
  protected readonly submitted = signal(false);
  protected readonly locationForm = form(this.model, (path) => {
    validate(path.location, ({ value }) => {
      if (this.submitted() && value() === null) {
        return { kind: 'required', message: 'Location is required.' };
      }
      return undefined;
    });
  });

  protected onSubmit(event: Event): void {
    event.preventDefault();
    this.submitted.set(true);
  }
}
