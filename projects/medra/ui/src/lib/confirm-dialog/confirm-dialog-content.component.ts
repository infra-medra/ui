import { AfterViewInit, ChangeDetectionStrategy, Component, ElementRef, inject, viewChild } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { IconComponent } from '../icon/icon.component';
import { ButtonDirective } from '../button/button.directive';
import { DIALOG_DATA, DIALOG_REF, DialogRef } from '../dialog/dialog.tokens';
import { ConfirmDialogData } from './confirm-dialog.types';

/**
 * Internal dialog content for `ConfirmDialogService` (not part of the public
 * API — consumers only ever see `ConfirmDialogService`/`ConfirmDialogOptions`).
 * Hosted inside `DialogShellComponent` exactly like any consumer-supplied
 * dialog content (see `dialog.service.ts`) — `ConfirmDialogService` is a thin
 * convenience wrapper over `DialogService`, not a second overlay
 * implementation. `dialogRef.close(true/false)` on Accept/Reject; Esc,
 * backdrop click, or the header close button all resolve to `undefined`
 * (dismissed) via `DialogShellComponent`'s own close button / `OverlayService`'s
 * Escape/backdrop handling — never routed through this component at all.
 *
 * The reject button gets initial focus by default (not the accept one), for
 * consistency with `ConfirmPopupContentComponent`'s own Reject-default —
 * same "dismissal is the safe default" reasoning: an accidental Enter-press
 * lands on Reject, not on an `acceptSeverity: 'danger'` action.
 * `DialogShellComponent`'s host also runs a CDK focus trap, whose
 * `focusInitialElementWhenReady()` runs after this component's
 * `ngAfterViewInit` and would focus the first tabbable element, the header
 * close button. The chosen control is therefore marked with
 * `cdkFocusInitial`, which the trap honors, as well as focused directly.
 *
 * **`defaultFocus`** makes that choice configurable —
 * `'accept'`/`'reject'`/`'close'`/`'none'` — but the default value itself
 * stays `'reject'`, for the reasoning above.
 * `'close'` targets the header close button, which lives in
 * `DialogShellComponent` — a sibling in the rendered DOM, not a child this
 * component can query directly, since the two are separate dynamically-
 * created component instances (the shell hosts this content component via
 * `ViewContainerRef.createComponent()`, see `dialog-shell.component.ts`).
 * Reached via a plain DOM query (`closest('med-dialog-shell')`) for the
 * shell's own `[data-dialog-close]` marker — a small, deliberate escape
 * hatch across that component boundary rather than plumbing a new
 * cross-component API just for this one focus target.
 *
 * **`data.headlessTemplate`/`data.messageTemplate`** —
 * see `ConfirmDialogService`'s own doc for the full reasoning. `headless`
 * takes over completely (icon, message, *and* the button row all skipped)
 * so the projected template can lay out anything, including its own
 * accept/reject controls, wired to the `onAccept`/`onReject` callbacks in
 * its context. `message` only replaces the `<p>` — the icon and buttons
 * stay exactly as they are otherwise.
 */
@Component({
  selector: 'med-confirm-dialog-content',
  standalone: true,
  imports: [IconComponent, ButtonDirective, NgTemplateOutlet],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (data.headlessTemplate; as tpl) {
      <ng-container [ngTemplateOutlet]="tpl" [ngTemplateOutletContext]="{ $implicit: data, onAccept: accept, onReject: reject }" />
    } @else {
      <div class="flex items-start gap-3">
        <med-icon [name]="data.iconName" variant="solid" [class]="'size-6 shrink-0 ' + data.iconClass" />
        @if (data.messageTemplate; as tpl) {
          <div [id]="data.messageId" class="flex-1 text-sm text-surface-700 dark:text-surface-200">
            <ng-container [ngTemplateOutlet]="tpl" [ngTemplateOutletContext]="{ $implicit: data }" />
          </div>
        } @else {
          <p [id]="data.messageId" class="flex-1 text-sm text-surface-700 dark:text-surface-200">{{ data.message }}</p>
        }
      </div>
      <div class="mt-4 flex justify-end gap-2">
        @if (data.rejectVisible) {
          <button
            #rejectButton
            medButton
            type="button"
            [attr.cdkFocusInitial]="initialFocus === 'reject' ? '' : null" variant="text" [severity]="data.rejectSeverity" (click)="reject()">
            @if (data.rejectIcon) {
              <med-icon [name]="data.rejectIcon" variant="mini" class="size-4" [attr.data-icon]="data.rejectIcon" />
            }
            {{ data.rejectLabel }}
          </button>
        }
        @if (data.acceptVisible) {
          <button
            #acceptButton
            medButton
            type="button"
            [attr.cdkFocusInitial]="initialFocus === 'accept' ? '' : null" [severity]="data.acceptSeverity" (click)="accept()">
            @if (data.acceptIcon) {
              <med-icon [name]="data.acceptIcon" variant="mini" class="size-4" [attr.data-icon]="data.acceptIcon" />
            }
            {{ data.acceptLabel }}
          </button>
        }
      </div>
    }
  `,
})
export class ConfirmDialogContentComponent implements AfterViewInit {
  protected readonly data = inject<ConfirmDialogData>(DIALOG_DATA);
  protected readonly dialogRef = inject<DialogRef<boolean>>(DIALOG_REF);
  private readonly elementRef = inject<ElementRef<HTMLElement>>(ElementRef);

  /**
   * The control that gets initial focus: `defaultFocus`, falling back to whichever button is
   * visible when the requested one is hidden. It is marked with `cdkFocusInitial` because the
   * modal's CDK focus trap runs its own initial focus after this component's `ngAfterViewInit`
   * and would otherwise move focus to the first tabbable element, the header close button.
   */
  protected readonly initialFocus = this.resolveInitialFocus();

  private readonly rejectButtonRef = viewChild<ElementRef<HTMLButtonElement>>('rejectButton');
  private readonly acceptButtonRef = viewChild<ElementRef<HTMLButtonElement>>('acceptButton');

  ngAfterViewInit(): void {
    switch (this.initialFocus) {
      case 'close': {
        const close = this.elementRef.nativeElement.closest('med-dialog-shell')?.querySelector<HTMLElement>('[data-dialog-close]');
        close?.setAttribute('cdkFocusInitial', '');
        close?.focus();
        return;
      }
      case 'accept':
        this.acceptButtonRef()?.nativeElement.focus();
        return;
      case 'reject':
        this.rejectButtonRef()?.nativeElement.focus();
        return;
    }
  }

  private resolveInitialFocus(): 'accept' | 'reject' | 'close' | 'none' {
    const { defaultFocus, acceptVisible, rejectVisible, headlessTemplate } = this.data;
    if (defaultFocus === 'none' || defaultFocus === 'close') {
      return defaultFocus;
    }
    if (headlessTemplate) {
      return 'none';
    }
    const visible = { accept: acceptVisible, reject: rejectVisible };
    if (visible[defaultFocus]) {
      return defaultFocus;
    }
    const other = defaultFocus === 'accept' ? 'reject' : 'accept';
    return visible[other] ? other : 'none';
  }

  protected readonly accept = (): void => this.dialogRef.close(true);
  protected readonly reject = (): void => this.dialogRef.close(false);
}
