import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { FileUploadComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-file-upload-reactive-forms-demo',
  imports: [ReactiveFormsModule, FileUploadComponent],
  templateUrl: './file-upload-reactive-forms.demo.html',
})
export class FileUploadReactiveFormsDemo {
  protected readonly filesControl = new FormControl<File[]>([], { nonNullable: true });
}
