import { Component, signal, viewChild, ChangeDetectionStrategy } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { InplaceComponent } from './inplace.component';
import { InplaceContentDirective, InplaceDisplayDirective } from './inplace.directives';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [InplaceComponent, InplaceDisplayDirective, InplaceContentDirective],
  template: `
    <med-inplace
      [(active)]="active"
      [closable]="closable()"
      [disabled]="disabled()"
      [preventClick]="preventClick()"
      [displayAriaLabel]="displayAriaLabel()"
      [displayClass]="displayClass()"
      [contentClass]="contentClass()"
      (activate)="activated.push($event)"
      (deactivate)="deactivated.push($event)"
    >
      <span medInplaceDisplay>Jane Doe</span>
      <input medInplaceContent aria-label="Name" />
    </med-inplace>
  `,
})
class ProjectedHostComponent {
  readonly inplace = viewChild.required(InplaceComponent);
  active = false;
  readonly closable = signal(false);
  readonly disabled = signal(false);
  readonly preventClick = signal(false);
  readonly displayAriaLabel = signal<string | null>(null);
  readonly displayClass = signal('');
  readonly contentClass = signal('');
  readonly activated: unknown[] = [];
  readonly deactivated: unknown[] = [];
}

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [InplaceComponent, InplaceDisplayDirective],
  template: `
    <med-inplace [(active)]="active" (deactivate)="deactivated.push($event)">
      <span medInplaceDisplay>Click to edit</span>
      <ng-template #content let-closeCallback="closeCallback">
        <input class="template-input" aria-label="Value" />
        <button type="button" class="done" (click)="closeCallback($event)">Done</button>
      </ng-template>
    </med-inplace>
  `,
})
class TemplateHostComponent {
  active = false;
  readonly deactivated: unknown[] = [];
}

// Binds no input, so scenarios relying on the library's defaults leave them unset.
@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [InplaceComponent, InplaceDisplayDirective, InplaceContentDirective],
  template: `
    <med-inplace>
      <span medInplaceDisplay>Jane Doe</span>
      <input medInplaceContent aria-label="Name" />
    </med-inplace>
  `,
})
class UnboundHostComponent {}

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [InplaceComponent, InplaceDisplayDirective, InplaceContentDirective],
  template: `
    <med-inplace [(active)]="active">
      <span medInplaceDisplay>Jane Doe</span>
      <input medInplaceContent aria-label="Name" />
    </med-inplace>
  `,
})
class ActiveOnlyHostComponent {
  active = true;
}

function unbound<T>(type: new () => T): ComponentFixture<T> {
  const fixture = TestBed.createComponent(type);
  fixture.detectChanges();
  return fixture;
}

function root(fixture: ComponentFixture<unknown>): HTMLElement {
  return (fixture.nativeElement as HTMLElement).querySelector<HTMLElement>('med-inplace')!;
}

function displayButton(fixture: ComponentFixture<unknown>): HTMLButtonElement {
  return root(fixture).querySelector<HTMLButtonElement>(':scope > button')!;
}

function contentRegion(fixture: ComponentFixture<unknown>): HTMLElement {
  return root(fixture).querySelector<HTMLElement>(':scope > div')!;
}

function setup(
  configure?: (host: ProjectedHostComponent) => void,
): ComponentFixture<ProjectedHostComponent> {
  const fixture = TestBed.createComponent(ProjectedHostComponent);
  configure?.(fixture.componentInstance);
  fixture.detectChanges();
  return fixture;
}

function input(fixture: ComponentFixture<unknown>, selector = 'input'): HTMLInputElement | null {
  return root(fixture).querySelector<HTMLInputElement>(selector);
}

function escape(target: HTMLElement, init: KeyboardEventInit = {}): KeyboardEvent {
  const event = new KeyboardEvent('keydown', {
    key: 'Escape',
    bubbles: true,
    cancelable: true,
    ...init,
  });
  target.dispatchEvent(event);
  return event;
}

describe('Inplace parity', () => {
  // @scenario CNT-013.S1
  it('CNT-013.S1: clicking the display button shows the content and focuses its input', () => {
    const fixture = unbound(UnboundHostComponent);
    expect(contentRegion(fixture).hidden).toBe(true);
    displayButton(fixture).click();
    fixture.detectChanges();
    expect(contentRegion(fixture).hidden).toBe(false);
    expect(displayButton(fixture).hidden).toBe(true);
    expect(document.activeElement).toBe(input(fixture));
  });

  // @scenario CNT-013.S2
  it('CNT-013.S2: the close button returns to the display view with focus on it', () => {
    const fixture = setup((h) => {
      h.active = true;
      h.closable.set(true);
    });
    root(fixture).querySelector<HTMLButtonElement>('button[aria-label="Close"]')!.click();
    fixture.detectChanges();
    expect(displayButton(fixture).hidden).toBe(false);
    expect(contentRegion(fixture).hidden).toBe(true);
    expect(document.activeElement).toBe(displayButton(fixture));
  });

  // @scenario CNT-013.S3
  it('CNT-013.S3: a typed value survives a close and reopen', () => {
    const fixture = setup((h) => h.closable.set(true));
    displayButton(fixture).click();
    fixture.detectChanges();
    input(fixture)!.value = 'Typed';
    root(fixture).querySelector<HTMLButtonElement>('button[aria-label="Close"]')!.click();
    fixture.detectChanges();
    displayButton(fixture).click();
    fixture.detectChanges();
    expect(input(fixture)!.value).toBe('Typed');
  });

  // @scenario CNT-013.S4
  it('CNT-013.S4: a disabled inplace does not open on click', () => {
    const fixture = setup((h) => h.disabled.set(true));
    displayButton(fixture).click();
    fixture.detectChanges();
    expect(displayButton(fixture).disabled).toBe(true);
    expect(contentRegion(fixture).hidden).toBe(true);
    expect(fixture.componentInstance.active).toBe(false);
  });

  // @scenario CNT-013.S5
  it('CNT-013.S5: open() and close() change the state once and emit once, even with preventClick', () => {
    const fixture = setup((h) => h.preventClick.set(true));
    const host = fixture.componentInstance;
    const inplace = host.inplace();

    inplace.open();
    inplace.open();
    fixture.detectChanges();
    expect(host.active).toBe(true);
    expect(contentRegion(fixture).hidden).toBe(false);
    expect(host.activated.length).toBe(1);

    inplace.close();
    inplace.close();
    fixture.detectChanges();
    expect(host.active).toBe(false);
    expect(host.deactivated.length).toBe(1);
    expect(document.activeElement).toBe(displayButton(fixture));

    const disabledFixture = setup((h) => h.disabled.set(true));
    disabledFixture.componentInstance.inplace().open();
    disabledFixture.detectChanges();
    expect(disabledFixture.componentInstance.active).toBe(false);
    expect(disabledFixture.componentInstance.activated.length).toBe(0);
  });

  // @scenario CNT-013.S6
  it('CNT-013.S6: the #content template renders on the first activation and stays', () => {
    const fixture = TestBed.createComponent(TemplateHostComponent);
    fixture.detectChanges();
    expect(input(fixture, '.template-input')).toBeNull();

    displayButton(fixture).click();
    fixture.detectChanges();
    const field = input(fixture, '.template-input')!;
    expect(field).not.toBeNull();
    expect(document.activeElement).toBe(field);
    field.value = 'Kept';

    root(fixture).querySelector<HTMLButtonElement>('.done')!.click();
    fixture.detectChanges();
    expect(fixture.componentInstance.active).toBe(false);
    expect(input(fixture, '.template-input')).toBe(field);

    displayButton(fixture).click();
    fixture.detectChanges();
    expect(input(fixture, '.template-input')!.value).toBe('Kept');
  });

  // @scenario CNT-013.S7
  it('CNT-013.S7: closeCallback passes its event to deactivate', () => {
    const fixture = TestBed.createComponent(TemplateHostComponent);
    fixture.componentInstance.active = true;
    fixture.detectChanges();
    const done = root(fixture).querySelector<HTMLButtonElement>('.done')!;
    let clickEvent: Event | undefined;
    done.addEventListener('click', (event) => (clickEvent = event), { capture: true });
    done.click();
    fixture.detectChanges();
    expect(fixture.componentInstance.active).toBe(false);
    expect(fixture.componentInstance.deactivated.length).toBe(1);
    expect(fixture.componentInstance.deactivated[0]).toBe(clickEvent);
    expect(clickEvent).toBeInstanceOf(MouseEvent);
  });

  // @scenario CNT-013.S8
  it('CNT-013.S8: displayAriaLabel names the display button, which has no aria-expanded', () => {
    const unset = unbound(UnboundHostComponent);
    expect(displayButton(unset).hasAttribute('aria-label')).toBe(false);
    expect(displayButton(unset).hasAttribute('aria-expanded')).toBe(false);

    const fixture = setup();
    fixture.componentInstance.displayAriaLabel.set('Edit name');
    fixture.detectChanges();
    expect(displayButton(fixture).getAttribute('aria-label')).toBe('Edit name');
    expect(displayButton(fixture).hasAttribute('aria-expanded')).toBe(false);
  });

  // @scenario CNT-013.S9
  it('CNT-013.S9: Escape in the content closes a closable inplace unless already handled', () => {
    const fixture = setup((h) => h.closable.set(true));
    displayButton(fixture).click();
    fixture.detectChanges();
    const field = input(fixture)!;
    expect(document.activeElement).toBe(field);

    const handled = new KeyboardEvent('keydown', {
      key: 'Escape',
      bubbles: true,
      cancelable: true,
    });
    handled.preventDefault();
    field.dispatchEvent(handled);
    fixture.detectChanges();
    expect(fixture.componentInstance.active).toBe(true);

    const event = escape(field);
    fixture.detectChanges();
    expect(event.defaultPrevented).toBe(true);
    expect(fixture.componentInstance.active).toBe(false);
    expect(fixture.componentInstance.deactivated.length).toBe(1);
    expect(document.activeElement).toBe(displayButton(fixture));

    const notClosable = unbound(ActiveOnlyHostComponent);
    const other = escape(input(notClosable)!);
    notClosable.detectChanges();
    expect(other.defaultPrevented).toBe(false);
    expect(notClosable.componentInstance.active).toBe(true);
  });

  // @scenario CNT-013.S10
  it('CNT-013.S10: displayClass and contentClass merge into their regions and keep the focus ring', () => {
    const fixture = setup((h) => {
      h.displayClass.set('w-full px-0');
      h.contentClass.set('gap-3');
    });
    const display = Array.from(displayButton(fixture).classList);
    expect(display).toContain('w-full');
    expect(display).toContain('px-0');
    expect(display).not.toContain('px-2');
    expect(display).toContain('focus-visible:ring-(length:--focus-ring-width)');

    const content = Array.from(contentRegion(fixture).classList);
    expect(content).toContain('gap-3');
    expect(content).not.toContain('gap-1');
  });
});
