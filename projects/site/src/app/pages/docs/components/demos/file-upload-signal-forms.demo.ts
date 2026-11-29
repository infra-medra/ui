import { Component, signal } from '@angular/core';
import { FormField, form } from '@angular/forms/signals';
import { FileUploadComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-file-upload-signal-forms-demo',
  imports: [FormField, FileUploadComponent],
  templateUrl: './file-upload-signal-forms.demo.html',
})
export class FileUploadSignalFormsDemo {
  private readonly model = signal<{ attachments: File[] }>({ attachments: [] });
  protected readonly uploadForm = form(this.model);
  protected readonly count = () => this.model().attachments.length;
}
