import { ApplicationRef, Component, ChangeDetectionStrategy } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { OverlayModule } from '@angular/cdk/overlay';
import { ImageComponent } from './image.component';

// Leaves previewLabel unbound, so its default applies.
@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [ImageComponent],
  template: `
    <med-image
      src="https://example.com/sunset.jpg"
      alt="Sunset over the bay"
      preview
      (opened)="events.push('opened')"
      (closed)="events.push('closed')"
    />
    <med-image class="no-alt" src="https://example.com/plain.jpg" preview />
  `,
})
class PreviewHostComponent {
  readonly events: string[] = [];
}

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [ImageComponent],
  template: `
    <med-image
      src="thumb.jpg"
      alt="Harbor"
      preview
      previewImageSrc="large.jpg"
      previewImageSrcSet="large.jpg 1x, large-2x.jpg 2x"
      previewImageSizes="100vw"
    />
  `,
})
class SourceHostComponent {}

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [ImageComponent],
  template: `
    <med-image
      src="https://example.com/plain.jpg"
      preview
      zoomInLabel="Aproximar"
      zoomOutLabel="Afastar"
      rotateLeftLabel="Girar para a esquerda"
      rotateRightLabel="Girar para a direita"
      closeLabel="Fechar"
      previewDialogLabel="Visualização da imagem"
    />
  `,
})
class LabelsHostComponent {}

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [ImageComponent],
  template: `
    <med-image src="https://example.com/tpl.jpg" alt="Templated" preview>
      <ng-template #indicator><span class="custom-indicator">Open</span></ng-template>
      <ng-template #preview let-src="src" let-alt="alt" let-transform="transform">
        <img class="custom-preview" [src]="src" [alt]="alt" [style.transform]="transform" />
      </ng-template>
      <ng-template #zoominicon><span class="icon-zoom-in"></span></ng-template>
      <ng-template #zoomouticon><span class="icon-zoom-out"></span></ng-template>
      <ng-template #rotatelefticon><span class="icon-rotate-left"></span></ng-template>
      <ng-template #rotaterighticon><span class="icon-rotate-right"></span></ng-template>
      <ng-template #closeicon><span class="icon-close"></span></ng-template>
    </med-image>
  `,
})
class TemplatesHostComponent {}

const RING = 'focus-visible:ring-(length:--focus-ring-width)';

function overlay(): HTMLElement {
  return document.querySelector<HTMLElement>('.cdk-overlay-container')!;
}

function panel(): HTMLElement | null {
  return overlay()?.querySelector<HTMLElement>('med-image-preview') ?? null;
}

function toolbarButton(label: string): HTMLButtonElement {
  return panel()!.querySelector<HTMLButtonElement>(`button[aria-label="${label}"]`)!;
}

function trigger(fixture: ComponentFixture<unknown>, index = 0): HTMLButtonElement {
  return (fixture.nativeElement as HTMLElement).querySelectorAll<HTMLButtonElement>(
    'med-image > button',
  )[index];
}

describe('Image preview', () => {
  let appRef: ApplicationRef;

  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [OverlayModule] });
    appRef = TestBed.inject(ApplicationRef);
  });

  afterEach(() => {
    document.querySelectorAll('.cdk-overlay-container').forEach((el) => el.remove());
  });

  function render<T>(type: new () => T): ComponentFixture<T> {
    const fixture = TestBed.createComponent(type);
    fixture.detectChanges();
    return fixture;
  }

  function open(fixture: ComponentFixture<unknown>, index = 0): void {
    trigger(fixture, index).click();
    appRef.tick();
  }

  // @scenario CNT-020.S1
  it('CNT-020.S1: the preview button opens a dialog with the same image and emits opened', () => {
    const fixture = render(PreviewHostComponent);
    open(fixture);
    expect(panel()!.getAttribute('role')).toBe('dialog');
    expect(panel()!.querySelector('img')!.getAttribute('src')).toBe(
      'https://example.com/sunset.jpg',
    );
    expect(fixture.componentInstance.events).toEqual(['opened']);
  });

  // @scenario CNT-020.S2
  it('CNT-020.S2: Escape closes the preview and emits closed', () => {
    const fixture = render(PreviewHostComponent);
    open(fixture);
    overlay().dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    expect(panel()).toBeNull();
    expect(fixture.componentInstance.events).toEqual(['opened', 'closed']);
  });

  // @scenario CNT-020.S3
  it('CNT-020.S3: zoom in is disabled at the maximum zoom', () => {
    const fixture = render(PreviewHostComponent);
    open(fixture);
    for (let i = 0; i < 4; i++) {
      toolbarButton('Zoom in').click();
    }
    appRef.tick();
    expect(toolbarButton('Zoom in').disabled).toBe(true);
  });

  // @scenario CNT-020.S4
  it('CNT-020.S4: activating the trigger again opens no second overlay', () => {
    const fixture = render(PreviewHostComponent);
    trigger(fixture).click();
    trigger(fixture).click();
    appRef.tick();
    expect(overlay().querySelectorAll('med-image-preview').length).toBe(1);
  });

  // @scenario CNT-020.S5
  it('CNT-020.S5: the preview button is named by previewLabel and alt and shows a focus ring', () => {
    const fixture = render(PreviewHostComponent);
    expect(trigger(fixture, 0).getAttribute('aria-label')).toBe(
      'View larger image, Sunset over the bay',
    );
    expect(trigger(fixture, 1).getAttribute('aria-label')).toBe('View larger image');
    expect(trigger(fixture, 0).classList).toContain(RING);
    const indicator = trigger(fixture, 0).querySelector<HTMLElement>('[data-indicator]')!;
    expect(indicator.classList).toContain('group-focus-visible:opacity-100');
  });

  // @scenario CNT-020.S6
  it('CNT-020.S6: opening focuses the close button and closing returns focus to the trigger', async () => {
    const fixture = render(PreviewHostComponent);
    const button = trigger(fixture);
    button.focus();
    open(fixture);
    await fixture.whenStable();
    appRef.tick();
    expect(document.activeElement).toBe(toolbarButton('Close'));

    toolbarButton('Close').click();
    appRef.tick();
    await fixture.whenStable();
    expect(panel()).toBeNull();
    expect(document.activeElement).toBe(button);
  });

  // @scenario CNT-020.S7
  it('CNT-020.S7: the preview shows previewImageSrc with its srcset and sizes', () => {
    const fixture = render(SourceHostComponent);
    expect(trigger(fixture).querySelector('img')!.getAttribute('src')).toBe('thumb.jpg');
    open(fixture);
    const large = panel()!.querySelector('img')!;
    expect(large.getAttribute('src')).toBe('large.jpg');
    expect(large.getAttribute('srcset')).toBe('large.jpg 1x, large-2x.jpg 2x');
    expect(large.getAttribute('sizes')).toBe('100vw');
  });

  // @scenario CNT-020.S8
  it('CNT-020.S8: the preview labels come from med-image inputs', () => {
    const fixture = render(LabelsHostComponent);
    open(fixture);
    for (const label of [
      'Aproximar',
      'Afastar',
      'Girar para a esquerda',
      'Girar para a direita',
      'Fechar',
    ]) {
      expect(toolbarButton(label)).not.toBeNull();
    }
    expect(panel()!.getAttribute('aria-label')).toBe('Visualização da imagem');
  });

  // @scenario CNT-020.S9
  it('CNT-020.S9: indicator, preview and icon templates replace their defaults', () => {
    const fixture = render(TemplatesHostComponent);
    const button = trigger(fixture);
    expect(button.querySelector('.custom-indicator')).not.toBeNull();
    expect(button.querySelector('med-icon[name="fa-solid fa-magnifying-glass-plus"]')).toBeNull();

    open(fixture);
    const icons: Record<string, string> = {
      'Zoom in': '.icon-zoom-in',
      'Zoom out': '.icon-zoom-out',
      'Rotate left': '.icon-rotate-left',
      'Rotate right': '.icon-rotate-right',
      Close: '.icon-close',
    };
    for (const [label, selector] of Object.entries(icons)) {
      expect(toolbarButton(label).querySelector(selector)).not.toBeNull();
      expect(toolbarButton(label).querySelector('med-icon')).toBeNull();
    }

    const custom = panel()!.querySelector<HTMLImageElement>('img.custom-preview')!;
    expect(custom.getAttribute('src')).toBe('https://example.com/tpl.jpg');
    expect(custom.getAttribute('alt')).toBe('Templated');
    expect(panel()!.querySelectorAll('img').length).toBe(1);
    const before = custom.style.transform;
    toolbarButton('Zoom in').click();
    appRef.tick();
    expect(custom.style.transform).not.toBe(before);
    expect(custom.style.transform).toContain('scale(1.5)');
  });

  it('sizes the preview dialog host to 90vw x 90vh so zoom uses available viewport area', () => {
    const fixture = render(PreviewHostComponent);
    open(fixture);

    const dialog = panel()!;
    expect(dialog.classList.contains('h-[90vh]')).toBe(true);
    expect(dialog.classList.contains('w-[90vw]')).toBe(true);
  });
});
