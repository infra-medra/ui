import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FileUploadComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-file-upload-template-driven-demo',
  imports: [FormsModule, FileUploadComponent],
  templateUrl: './file-upload-template-driven.demo.html',
})
export class FileUploadTemplateDrivenDemo {
  protected files: File[] = [];
}
