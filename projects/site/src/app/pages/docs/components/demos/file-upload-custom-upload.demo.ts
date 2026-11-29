import { Component, signal } from '@angular/core';
import { FileUploadComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-file-upload-custom-upload-demo',
  imports: [FileUploadComponent],
  templateUrl: './file-upload-custom-upload.demo.html',
})
export class FileUploadCustomUploadDemo {
  protected readonly files = signal<File[]>([]);
  protected readonly handledCount = signal(0);

  protected onUpload(event: { readonly files: File[] }): void {
    this.handledCount.set(event.files.length);
  }
}
