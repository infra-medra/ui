import { AfterViewInit, ChangeDetectionStrategy, Component, ElementRef, computed, inject, input, output, viewChild } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { IconComponent } from '../icon/icon.component';
import { ButtonDirective } from '../button/button.directive';
import { ConfirmPopupData } from './confirm-popup.types';

/**
 * Internal overlay content for `ConfirmPopupService` (not part of the public API — consumers only
 * ever see `ConfirmPopupService`/`ConfirmPopupOptions`). Same icon + message + Accept/Reject shape
 * as `ConfirmDialogContentComponent`, resolved through the `resolved` output instead of an injected
 * dialog ref, since the popup is a connected overlay opened through `OverlayService.openConnected()`
 * rather than `DialogService`.
 *
 * The host is a modal `alertdialog`: the service opens it with a focus trap, so it also carries
 * `aria-modal="true"`. It is described by the element holding the message, either the plain `<p>`
 * or the wrapper around `contentTemplate`; a headless body has no built-in message, so it gets no
 * description. The `id`s come from the service, which also points the trigger's `aria-controls` at
 * the popup.
 *
 * Initial focus follows `defaultFocus` (reject by default, so an accidental Enter dismisses),
 * falling back to the visible button, and to the popup itself (`tabindex="-1"`) for `'none'` or
 * when no button is shown. The focus trap runs its own initial focus after `ngAfterViewInit` and
 * would otherwise move focus to the first tabbable element, so the target is marked with
 * `cdkFocusInitial`, which the trap honors, as well as focused directly. A headless body is left to
 * the trap, which focuses its first tabbable element.
 *
 * `headlessTemplate` takes over completely (icon, message and buttons); `contentTemplate` only
 * replaces the icon and message.
 */
@Component({
  selector: 'med-confirm-popup-content',
  standalone: true,
  imports: [IconComponent, ButtonDirective, NgTemplateOutlet],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'block outline-none',
    role: 'alertdialog',
    'aria-modal': 'true',
    tabindex: '-1',
    '[id]': 'data().popupId',
    '[attr.aria-describedby]': 'data().headlessTemplate ? null : data().messageId',
    '[attr.cdkFocusInitial]': 'initialFocus() === "popup" ? "" : null',
  },
  template: `
    @if (data().headlessTemplate; as tpl) {
      <ng-container [ngTemplateOutlet]="tpl" [ngTemplateOutletContext]="{ $implicit: data(), onAccept: accept, onReject: reject }" />
    } @else {
      <div class="flex items-start gap-3">
        @if (data().contentTemplate; as tpl) {
          <div [id]="data().messageId" class="flex-1">
            <ng-container [ngTemplateOutlet]="tpl" [ngTemplateOutletContext]="{ $implicit: data() }" />
          </div>
        } @else {
          <med-icon [name]="data().iconName" variant="solid" [class]="'size-5 shrink-0 ' + data().iconClass" />
          <p [id]="data().messageId" class="flex-1 text-sm text-surface-700 dark:text-surface-200">{{ data().message }}</p>
        }
      </div>
      <div class="mt-3 flex justify-end gap-2">
        @if (data().rejectVisible) {
          <button
            #rejectButton
            medButton
            type="button"
            size="sm"
            variant="text"
            [severity]="data().rejectSeverity"
            [attr.cdkFocusInitial]="initialFocus() === 'reject' ? '' : null"
            (click)="reject()"
          >
            @if (data().rejectIcon; as icon) {
              <med-icon [name]="icon" variant="mini" class="size-4" [attr.data-icon]="icon" />
            }
            {{ data().rejectLabel }}
          </button>
        }
        @if (data().acceptVisible) {
          <button
            #acceptButton
            medButton
            type="button"
            size="sm"
            [severity]="data().acceptSeverity"
            [attr.cdkFocusInitial]="initialFocus() === 'accept' ? '' : null"
            (click)="accept()"
          >
            @if (data().acceptIcon; as icon) {
              <med-icon [name]="icon" variant="mini" class="size-4" [attr.data-icon]="icon" />
            }
            {{ data().acceptLabel }}
          </button>
        }
      </div>
    }
  `,
})
export class ConfirmPopupContentComponent implements AfterViewInit {
  readonly data = input.required<ConfirmPopupData>();
  readonly resolved = output<boolean>();

  private readonly elementRef = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly rejectButtonRef = viewChild<ElementRef<HTMLButtonElement>>('rejectButton');
  private readonly acceptButtonRef = viewChild<ElementRef<HTMLButtonElement>>('acceptButton');

  /** The element that gets initial focus, or `null` for a headless body, which the focus trap handles. */
  protected readonly initialFocus = computed<'accept' | 'reject' | 'popup' | null>(() => {
    const { defaultFocus, acceptVisible, rejectVisible, headlessTemplate } = this.data();
    if (headlessTemplate) {
      return null;
    }
    if (defaultFocus === 'none') {
      return 'popup';
    }
    const visible = { accept: acceptVisible, reject: rejectVisible };
    if (visible[defaultFocus]) {
      return defaultFocus;
    }
    const other = defaultFocus === 'accept' ? 'reject' : 'accept';
    return visible[other] ? other : 'popup';
  });

  ngAfterViewInit(): void {
    switch (this.initialFocus()) {
      case 'accept':
        this.acceptButtonRef()?.nativeElement.focus();
        return;
      case 'reject':
        this.rejectButtonRef()?.nativeElement.focus();
        return;
      case 'popup':
        this.elementRef.nativeElement.focus();
        return;
    }
  }

  protected readonly accept = (): void => this.resolved.emit(true);
  protected readonly reject = (): void => this.resolved.emit(false);
}
