import { Component, signal } from '@angular/core';
import { FileUploadComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-file-upload-advanced-demo',
  imports: [FileUploadComponent],
  templateUrl: './file-upload-advanced.demo.html',
})
export class FileUploadAdvancedDemo {
  protected readonly files = signal<File[]>([]);
}
