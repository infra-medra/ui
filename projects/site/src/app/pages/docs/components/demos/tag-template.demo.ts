import { Component } from '@angular/core';
import { IconComponent, TagComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-tag-template-demo',
  imports: [TagComponent, IconComponent],
  templateUrl: './tag-template.demo.html',
})
export class TagTemplateDemo {}
