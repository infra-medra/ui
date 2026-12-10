import { Component, ChangeDetectionStrategy } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { InplaceComponent } from './inplace.component';
import { InplaceContentDirective, InplaceDisplayDirective } from './inplace.directives';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [InplaceComponent, InplaceDisplayDirective, InplaceContentDirective],
  template: `
    <div class="outer" (keydown)="outerKeys.push($event.key)">
      <med-inplace closable [(active)]="active">
        <span medInplaceDisplay>Jane Doe</span>
        <input medInplaceContent aria-label="Name" />
      </med-inplace>
    </div>
  `,
})
class NestedHostComponent {
  active = true;
  readonly outerKeys: string[] = [];
}

describe('Inplace review cases', () => {
  it('keeps a handled Escape from reaching an ancestor, such as an enclosing dialog', () => {
    const fixture = TestBed.createComponent(NestedHostComponent);
    fixture.detectChanges();
    const input = (fixture.nativeElement as HTMLElement).querySelector('input')!;

    input.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }),
    );
    fixture.detectChanges();

    expect(fixture.componentInstance.active).toBe(false);
    expect(fixture.componentInstance.outerKeys).toEqual([]);
  });
});
