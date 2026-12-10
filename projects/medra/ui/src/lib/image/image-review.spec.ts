import { Component, ChangeDetectionStrategy } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ImageComponent } from './image.component';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [ImageComponent],
  template: `
    <med-image class="rounded-lg preview-host" src="https://example.com/a.jpg" alt="A" preview />
    <med-image class="rounded-lg broken-host" src="https://example.com/missing.jpg" alt="B" />
  `,
})
class RoundedHostComponent {}

function hostOf(fixture: ComponentFixture<unknown>, selector: string): HTMLElement {
  return (fixture.nativeElement as HTMLElement).querySelector<HTMLElement>(selector)!;
}

describe('Image review fixes', () => {
  // @scenario CNT-019.S6
  it('CNT-019.S6: the image, the preview button and the fallback inherit the host rounding', () => {
    const fixture = TestBed.createComponent(RoundedHostComponent);
    fixture.detectChanges();

    const preview = hostOf(fixture, '.preview-host');
    expect(preview.classList).toContain('rounded-lg');
    expect(preview.querySelector('button')!.classList).toContain('rounded-[inherit]');
    expect(preview.querySelector('img')!.classList).toContain('rounded-[inherit]');

    const broken = hostOf(fixture, '.broken-host');
    broken.querySelector('img')!.dispatchEvent(new Event('error'));
    fixture.detectChanges();
    const panel = broken.querySelector('med-icon')!.parentElement!;
    expect(panel.classList).toContain('rounded-[inherit]');
  });
});
