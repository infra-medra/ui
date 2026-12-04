import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ButtonDirective, TreeSelectComponent, type TreeNode } from '@medra.dev/ui';

@Component({
  selector: 'app-tree-select-reactive-forms-demo',
  imports: [ReactiveFormsModule, TreeSelectComponent, ButtonDirective],
  templateUrl: './tree-select-reactive-forms.demo.html',
})
export class TreeSelectReactiveFormsDemo {
  private readonly fb = inject(FormBuilder);

  protected readonly bins: TreeNode[] = [
    {
      label: 'Warehouse A',
      children: [{ label: 'Bin 12' }, { label: 'Bin 13' }],
    },
  ];

  protected readonly form = this.fb.group({
    location: this.fb.control<TreeNode | null>(null, Validators.required),
  });

  protected submitted = false;

  protected onSubmit(): void {
    this.submitted = true;
    this.form.markAllAsTouched();
  }
}
