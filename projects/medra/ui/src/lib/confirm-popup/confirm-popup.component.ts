import {
  ChangeDetectionStrategy,
  Component,
  OnDestroy,
  OnInit,
  TemplateRef,
  booleanAttribute,
  contentChild,
  inject,
  input,
} from '@angular/core';
import { ButtonSeverity } from '../button/button.styles';
import { MessageSeverity } from '../message/message.styles';
import { ConfirmPopupService } from './confirm-popup.service';
import { ConfirmPopupData } from './confirm-popup.types';

/**
 * Declarative ConfirmPopup host. It renders nothing; it registers its inputs and its `#content`
 * and `#headless` templates with `ConfirmPopupService` as defaults for `confirm()` calls with the
 * same `key` (matched exactly). Inputs left unset keep the popup's own defaults, and a call's own
 * options override the host's.
 */
@Component({
  selector: 'med-confirm-popup',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'hidden' },
  template: '',
})
export class ConfirmPopupComponent implements OnInit, OnDestroy {
  private readonly confirmPopupService = inject(ConfirmPopupService);

  /** Targets this host from `ConfirmPopupService.confirm()` calls that pass the same `key`. A call without a key reaches the host that has none. Keys are matched exactly; never build one from user input. */
  readonly key = input<string | undefined>(undefined);
  readonly message = input<string | undefined>(undefined);
  readonly severity = input<MessageSeverity | undefined>(undefined);
  readonly icon = input<string | undefined>(undefined);
  readonly acceptLabel = input<string | undefined>(undefined);
  readonly rejectLabel = input<string | undefined>(undefined);
  readonly acceptSeverity = input<ButtonSeverity | undefined>(undefined);
  readonly rejectSeverity = input<ButtonSeverity | undefined>(undefined);
  /** Icon name rendered inside the accept button, before its label. */
  readonly acceptIcon = input<string | undefined>(undefined);
  /** Icon name rendered inside the reject button, before its label. */
  readonly rejectIcon = input<string | undefined>(undefined);
  /** Closes the popup on Escape. Unset leaves the popup default, `true`. */
  readonly closeOnEscape = input<boolean | undefined>(undefined);
  readonly acceptVisible = input(true, { transform: booleanAttribute });
  readonly rejectVisible = input(true, { transform: booleanAttribute });
  /** Which control gets initial focus. Default: `'reject'`, so pressing Enter right after the popup opens dismisses instead of confirming. */
  readonly defaultFocus = input<'accept' | 'reject' | 'none'>('reject');

  /** An `<ng-template #content>` that replaces the icon and message. */
  readonly contentTemplate = contentChild<string, TemplateRef<{ $implicit: ConfirmPopupData }>>('content', { read: TemplateRef });
  /** An `<ng-template #headless>` that replaces the whole body. */
  readonly headlessTemplate = contentChild<
    string,
    TemplateRef<{ $implicit: ConfirmPopupData; onAccept: () => void; onReject: () => void }>
  >('headless', { read: TemplateRef });

  ngOnInit(): void {
    this.confirmPopupService.registerHost(this);
  }

  ngOnDestroy(): void {
    this.confirmPopupService.unregisterHost(this);
  }
}
