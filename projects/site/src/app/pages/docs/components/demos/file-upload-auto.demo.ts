import { Component, signal } from '@angular/core';
import { FileUploadComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-file-upload-auto-demo',
  imports: [FileUploadComponent],
  templateUrl: './file-upload-auto.demo.html',
})
export class FileUploadAutoDemo {
  protected readonly files = signal<File[]>([]);
  protected readonly uploadedNames = signal<string[]>([]);

  protected onCustomAutoUpload(event: { readonly files: File[] }): void {
    this.uploadedNames.set(event.files.map((f) => f.name));
  }
}
