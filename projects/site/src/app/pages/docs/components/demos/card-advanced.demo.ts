import { Component } from '@angular/core';
import {
  AvatarComponent,
  ButtonDirective,
  CardComponent,
  CardFooterDirective,
  CardHeaderDirective,
  CardSubtitleDirective,
  CardTitleDirective,
  IconComponent,
  TagComponent,
} from '@medra.dev/ui';

@Component({
  selector: 'app-card-advanced-demo',
  imports: [
    AvatarComponent,
    ButtonDirective,
    CardComponent,
    CardFooterDirective,
    CardHeaderDirective,
    CardSubtitleDirective,
    CardTitleDirective,
    IconComponent,
    TagComponent,
  ],
  templateUrl: './card-advanced.demo.html',
})
export class CardAdvancedDemo {}
