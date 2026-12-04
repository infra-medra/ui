import { Component, viewChild } from '@angular/core';
import { ButtonDirective, ScrollPanelComponent } from '@medra.dev/ui';

@Component({
  selector: 'app-scroll-panel-scroll-to-demo',
  imports: [ButtonDirective, ScrollPanelComponent],
  templateUrl: './scroll-panel-scroll-to.demo.html',
})
export class ScrollPanelScrollToDemo {
  protected readonly entries = Array.from(
    { length: 30 },
    (_, i) => `09:${String(i * 2).padStart(2, '0')} Order ${1040 + i} updated`,
  );
  private readonly panel = viewChild.required(ScrollPanelComponent);

  protected scrollToTop(): void {
    this.panel().scrollTop(0);
  }

  protected scrollToBottom(): void {
    this.panel().scrollTop(Number.MAX_SAFE_INTEGER);
  }
}
