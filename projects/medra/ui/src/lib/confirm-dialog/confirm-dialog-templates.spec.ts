import { ApplicationRef, Component, ChangeDetectionStrategy } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { OverlayModule } from '@angular/cdk/overlay';
import { ConfirmDialogComponent } from './confirm-dialog.component';
import { ConfirmDialogService } from './confirm-dialog.service';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [ConfirmDialogComponent],
  template: `
    <med-confirm-dialog key="content-element">
      <p #content>Not a content template</p>
    </med-confirm-dialog>
    <med-confirm-dialog key="headless-element">
      <div #headless>Not a headless template</div>
    </med-confirm-dialog>
  `,
})
class ElementHostsComponent {}

function shell(): HTMLElement {
  return document.querySelector('.cdk-overlay-container med-dialog-shell') as HTMLElement;
}

describe('ConfirmDialogComponent template queries', () => {
  let service: ConfirmDialogService;
  let appRef: ApplicationRef;

  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [OverlayModule, ElementHostsComponent] });
    service = TestBed.inject(ConfirmDialogService);
    appRef = TestBed.inject(ApplicationRef);
    TestBed.createComponent(ElementHostsComponent).detectChanges();
  });

  afterEach(() => {
    document.querySelectorAll('.cdk-overlay-container').forEach((el) => el.remove());
  });

  it('ignores a plain element named #content and shows the plain message', () => {
    service.confirm({ key: 'content-element', message: 'Plain text' });
    appRef.tick();

    expect(shell().textContent).toContain('Plain text');
    expect(shell().textContent).not.toContain('Not a content template');
  });

  it('ignores a plain element named #headless and keeps the built-in buttons', () => {
    service.confirm({ key: 'headless-element', message: 'Plain text' });
    appRef.tick();

    const labels = [...shell().querySelectorAll('button')].map((b) => b.textContent?.trim());
    expect(shell().textContent).toContain('Plain text');
    expect(shell().textContent).not.toContain('Not a headless template');
    expect(labels).toEqual(expect.arrayContaining(['Yes', 'No']));
  });
});
