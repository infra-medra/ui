import { Component, signal } from '@angular/core';
import { FileUploadComponent, type RejectedFile } from '@medra.dev/ui';

@Component({
  selector: 'app-file-upload-validation-demo',
  imports: [FileUploadComponent],
  templateUrl: './file-upload-validation.demo.html',
})
export class FileUploadValidationDemo {
  protected readonly files = signal<File[]>([]);
  protected readonly lastRejected = signal('');

  protected onRejected(rejected: readonly RejectedFile[]): void {
    this.lastRejected.set(rejected.map((r) => `${r.file.name} (${r.reason})`).join(', '));
  }
}
