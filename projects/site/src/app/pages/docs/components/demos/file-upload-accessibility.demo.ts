import { Component, signal } from '@angular/core';
import { FileUploadComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-file-upload-accessibility-demo',
  imports: [FileUploadComponent],
  templateUrl: './file-upload-accessibility.demo.html',
})
export class FileUploadAccessibilityDemo {
  protected readonly files = signal<File[]>([]);
}
