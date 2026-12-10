import { Component, signal, ChangeDetectionStrategy } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ImageComponent } from './image.component';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [ImageComponent],
  template: `
    <med-image
      [src]="src()"
      alt="Logo"
      [width]="width()"
      [height]="height()"
      (imageError)="errors.push($event)"
    />
  `,
})
class PlainHostComponent {
  readonly src = signal('https://example.com/logo.png');
  readonly width = signal<number | null>(null);
  readonly height = signal<number | null>(null);
  readonly errors: Event[] = [];
}

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [ImageComponent],
  template: `
    <med-image
      src="https://example.com/photo.jpg"
      alt="A photo"
      class="w-64"
      imageClass="rounded-lg"
      [imageStyle]="{ objectFit: 'cover' }"
      loading="lazy"
    />
  `,
})
class ClassesHostComponent {}

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [ImageComponent],
  template: `
    <med-image src="https://example.com/custom.jpg" alt="Custom" (imageError)="errors.push($event)">
      <ng-template #image let-src="src" let-alt="alt" let-errorCallback="errorCallback">
        <img class="custom-img" [src]="src" [alt]="alt" (error)="errorCallback($event)" />
      </ng-template>
    </med-image>
  `,
})
class TemplateHostComponent {
  readonly errors: Event[] = [];
}

function render<T>(type: new () => T, configure?: (host: T) => void): ComponentFixture<T> {
  const fixture = TestBed.createComponent(type);
  configure?.(fixture.componentInstance);
  fixture.detectChanges();
  return fixture;
}

function host(fixture: ComponentFixture<unknown>): HTMLElement {
  return (fixture.nativeElement as HTMLElement).querySelector<HTMLElement>('med-image')!;
}

function img(fixture: ComponentFixture<unknown>): HTMLImageElement | null {
  return host(fixture).querySelector<HTMLImageElement>('img');
}

function fallbackIcon(fixture: ComponentFixture<unknown>): HTMLElement | null {
  return host(fixture).querySelector<HTMLElement>('med-icon');
}

describe('Image display', () => {
  // @scenario CNT-019.S1
  it('CNT-019.S1: width and height become attributes of the <img>', () => {
    const fixture = render(PlainHostComponent, (h) => {
      h.width.set(200);
      h.height.set(100);
    });
    expect(img(fixture)!.getAttribute('width')).toBe('200');
    expect(img(fixture)!.getAttribute('height')).toBe('100');
  });

  // @scenario CNT-019.S2
  it('CNT-019.S2: a load failure emits imageError and shows a placeholder labeled from alt', () => {
    const fixture = render(PlainHostComponent);
    const error = new Event('error');
    img(fixture)!.dispatchEvent(error);
    fixture.detectChanges();
    expect(fixture.componentInstance.errors).toEqual([error]);
    expect(img(fixture)).toBeNull();
    const iconEl = fallbackIcon(fixture)!.querySelector('i')!;
    expect(iconEl.getAttribute('role')).toBe('img');
    expect(iconEl.getAttribute('aria-label')).toBe('Image failed to load: Logo');
  });

  // @scenario CNT-019.S3
  it('CNT-019.S3: a new src after a failure shows the <img> again', () => {
    const fixture = render(PlainHostComponent);
    img(fixture)!.dispatchEvent(new Event('error'));
    fixture.detectChanges();
    expect(img(fixture)).toBeNull();

    fixture.componentInstance.src.set('https://example.com/other.png');
    fixture.detectChanges();
    expect(img(fixture)!.getAttribute('src')).toBe('https://example.com/other.png');
  });

  // @scenario CNT-019.S4
  it('CNT-019.S4: class sizes the host while imageClass, imageStyle and loading go to the <img>', () => {
    const fixture = render(ClassesHostComponent);
    const root = host(fixture);
    const image = img(fixture)!;
    expect(root.classList).toContain('w-64');
    expect(root.classList).not.toContain('rounded-lg');
    expect(image.classList).not.toContain('w-64');
    expect(image.classList).toContain('rounded-lg');
    expect(image.style.objectFit).toBe('cover');
    expect(image.getAttribute('loading')).toBe('lazy');

    image.dispatchEvent(new Event('error'));
    fixture.detectChanges();
    const panel = fallbackIcon(fixture)!.parentElement!;
    expect(panel.classList).toContain('rounded-lg');
    expect(root.classList).not.toContain('rounded-lg');
  });

  // @scenario CNT-019.S5
  it('CNT-019.S5: an #image template replaces the <img> and its errorCallback triggers the fallback', () => {
    const fixture = render(TemplateHostComponent);
    const custom = host(fixture).querySelector<HTMLImageElement>('img.custom-img')!;
    expect(custom.getAttribute('src')).toBe('https://example.com/custom.jpg');
    expect(custom.getAttribute('alt')).toBe('Custom');
    expect(host(fixture).querySelectorAll('img').length).toBe(1);

    const error = new Event('error');
    custom.dispatchEvent(error);
    fixture.detectChanges();
    expect(fixture.componentInstance.errors).toEqual([error]);
    expect(img(fixture)).toBeNull();
    expect(fallbackIcon(fixture)).not.toBeNull();
  });
});
