import { Component, ChangeDetectionStrategy } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { TimelineComponent } from './timeline.component';

interface Event {
  title: string;
}

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [TimelineComponent],
  template: `
    <med-timeline [value]="events">
      <ng-template #content let-event>{{ event.title }}</ng-template>
    </med-timeline>
  `,
})
class HostComponent {
  events: Event[] = [{ title: 'Ordered' }, { title: 'Shipped' }, { title: 'Delivered' }];
}

function items(fixture: { nativeElement: HTMLElement }): HTMLElement[] {
  return Array.from(fixture.nativeElement.querySelectorAll('li'));
}

function markers(fixture: { nativeElement: HTMLElement }): HTMLElement[] {
  return Array.from(fixture.nativeElement.querySelectorAll('li > div > span:first-child'));
}

function connectors(fixture: { nativeElement: HTMLElement }): HTMLElement[] {
  return Array.from(fixture.nativeElement.querySelectorAll('li > div > span:nth-child(2)'));
}

function create(configure?: (h: HostComponent) => void) {
  const fixture = TestBed.createComponent(HostComponent);
  configure?.(fixture.componentInstance);
  fixture.detectChanges();
  return fixture;
}

describe('TimelineComponent', () => {
  it('renders one <li> per event, with the projected content', () => {
    const fixture = create();
    const rows = items(fixture);
    expect(rows).toHaveLength(3);
    expect(rows.map((el) => el.textContent?.trim())).toEqual(['Ordered', 'Shipped', 'Delivered']);
  });

  it('renders a marker for every event', () => {
    const fixture = create();
    expect(markers(fixture)).toHaveLength(3);
  });

  it('renders a connector between every event except after the last one', () => {
    const fixture = create();
    expect(connectors(fixture)).toHaveLength(2);
  });

  it('renders nothing when the value is empty', () => {
    const fixture = create((h) => (h.events = []));
    expect(items(fixture)).toHaveLength(0);
    expect(fixture.nativeElement.querySelector('ol')).toBeNull();
  });
});

describe('TimelineComponent (marker/opposite templates)', () => {
  @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
    standalone: true,
    imports: [TimelineComponent],
    template: `
      <med-timeline [value]="events">
        @if (withOpposite) {
          <ng-template #opposite let-event>
            <span class="opposite-marker">{{ event.title }}-opposite</span>
          </ng-template>
        }
        @if (withMarker) {
          <ng-template #marker>
            <span class="custom-marker"></span>
          </ng-template>
        }
        <ng-template #content let-event>{{ event.title }}</ng-template>
      </med-timeline>
    `,
  })
  class TemplatesHostComponent {
    events: Event[] = [{ title: 'Ordered' }, { title: 'Shipped' }];
    withOpposite = false;
    withMarker = false;
  }

  function createWithTemplates(configure?: (h: TemplatesHostComponent) => void) {
    const fixture = TestBed.createComponent(TemplatesHostComponent);
    configure?.(fixture.componentInstance);
    fixture.detectChanges();
    return fixture;
  }

  it('falls back to the default dot marker when no #marker template is projected', () => {
    const fixture = createWithTemplates();
    expect(fixture.nativeElement.querySelectorAll('.rounded-full.border-2')).toHaveLength(2);
    expect(fixture.nativeElement.querySelector('.custom-marker')).toBeNull();
  });

  it('renders the #marker template instead of the default dot when projected', () => {
    const fixture = createWithTemplates((h) => (h.withMarker = true));
    expect(fixture.nativeElement.querySelectorAll('.custom-marker')).toHaveLength(2);
    expect(fixture.nativeElement.querySelector('.rounded-full.border-2')).toBeNull();
  });

  it('renders no opposite column when no #opposite template is projected', () => {
    const fixture = createWithTemplates();
    expect(fixture.nativeElement.querySelector('.opposite-marker')).toBeNull();
  });

  it('renders the #opposite template, bound to the event, in its own column before the marker', () => {
    const fixture = createWithTemplates((h) => (h.withOpposite = true));
    const opposites = fixture.nativeElement.querySelectorAll('.opposite-marker');
    expect(Array.from(opposites).map((el) => (el as HTMLElement).textContent)).toEqual(['Ordered-opposite', 'Shipped-opposite']);

    const firstLi = fixture.nativeElement.querySelector('li') as HTMLElement;
    expect(firstLi.firstElementChild?.querySelector('.opposite-marker')).not.toBeNull();
  });

  // @scenario UI-008.S2
  describe('layout and align (Wave 2)', () => {
    @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
      standalone: true,
      imports: [TimelineComponent],
      template: `
        <med-timeline [value]="events" [layout]="layout" [align]="align">
          <ng-template #content let-e>{{ e }}</ng-template>
        </med-timeline>
      `,
    })
    class LayoutHostComponent {
      events = ['One', 'Two', 'Three'];
      layout: 'vertical' | 'horizontal' = 'vertical';
      align: 'left' | 'right' | 'alternate' | 'top' | 'bottom' = 'left';
    }

    it('renders horizontal flex-row list when layout is horizontal', () => {
      const fixture = TestBed.createComponent(LayoutHostComponent);
      fixture.componentInstance.layout = 'horizontal';
      fixture.detectChanges();

      const ol = fixture.nativeElement.querySelector('ol') as HTMLElement;
      expect(ol.className).toContain('flex-row');
    });

    it('applies right and alternate row alignment', () => {
      const fixture = TestBed.createComponent(LayoutHostComponent);
      fixture.componentInstance.align = 'alternate';
      fixture.detectChanges();

      const items = Array.from(fixture.nativeElement.querySelectorAll('li')) as HTMLElement[];
      expect(items[0].className).not.toContain('flex-row-reverse');
      expect(items[1].className).toContain('flex-row-reverse');
    });
  });
});

type Fixture<H> = { nativeElement: HTMLElement; componentInstance: H; detectChanges(): void; changeDetectorRef: { markForCheck(): void } };

function rerender<H>(fixture: Fixture<H>): void {
  fixture.changeDetectorRef.markForCheck();
  fixture.detectChanges();
}

function columnsOf(li: HTMLElement): string[] {
  return Array.from(li.children).map((child) => {
    if (child.hasAttribute('data-timeline-opposite')) return 'opposite';
    if (child.hasAttribute('data-timeline-separator')) return 'separator';
    if (child.hasAttribute('data-timeline-content')) return 'content';
    return 'other';
  });
}

function isReversed(li: HTMLElement): boolean {
  return li.classList.contains('flex-row-reverse') || li.classList.contains('flex-col-reverse');
}

function column(li: HTMLElement, name: 'opposite' | 'separator' | 'content'): HTMLElement {
  return li.querySelector(`:scope > [data-timeline-${name}]`) as HTMLElement;
}

function eventItems(root: HTMLElement): HTMLElement[] {
  return Array.from(root.querySelectorAll('ol > li'));
}

describe('TimelineComponent (parity)', () => {
  // @scenario DAT-019.S1
  it('DAT-019.S1: a timeline of three events has three markers and two connectors', () => {
    const fixture = create();
    const lis = eventItems(fixture.nativeElement);
    expect(lis).toHaveLength(3);
    expect(markers(fixture)).toHaveLength(3);
    expect(connectors(fixture)).toHaveLength(2);
    expect(column(lis[2], 'separator').querySelectorAll('span')).toHaveLength(1);
  });

  // @scenario DAT-083.S1
  it('DAT-083.S1: events render in one ordered list without a role or accessible name', () => {
    const fixture = create();
    const lists = fixture.nativeElement.querySelectorAll('ol');
    expect(lists).toHaveLength(1);
    expect(fixture.nativeElement.querySelector('ul')).toBeNull();
    const lis = eventItems(fixture.nativeElement);
    expect(lis.map((li) => column(li, 'content').textContent?.trim())).toEqual(['Ordered', 'Shipped', 'Delivered']);
    const ol = lists[0] as HTMLElement;
    expect(ol.hasAttribute('role')).toBe(false);
    expect(ol.hasAttribute('aria-label')).toBe(false);
    expect(ol.hasAttribute('aria-labelledby')).toBe(false);
  });

  describe('accessible name', () => {
    @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
      standalone: true,
      imports: [TimelineComponent],
      template: `
        <h3 id="history-heading">History</h3>
        <med-timeline id="labelled" [value]="events" [ariaLabel]="label">
          <ng-template #content let-e>{{ e }}</ng-template>
        </med-timeline>
        <med-timeline id="labelledby" [value]="events" ariaLabelledBy="history-heading">
          <ng-template #content let-e>{{ e }}</ng-template>
        </med-timeline>
      `,
    })
    class AriaHostComponent {
      events = ['One', 'Two'];
      label: string | undefined = 'Order history';
    }

    function lists(fixture: { nativeElement: HTMLElement }): [HTMLElement, HTMLElement] {
      return [
        fixture.nativeElement.querySelector('#labelled ol') as HTMLElement,
        fixture.nativeElement.querySelector('#labelledby ol') as HTMLElement,
      ];
    }

    // @scenario DAT-083.S2
    it('DAT-083.S2: ariaLabel and ariaLabelledBy name the ordered list', () => {
      const fixture = TestBed.createComponent(AriaHostComponent);
      fixture.detectChanges();
      const [labelled, labelledBy] = lists(fixture);
      expect(labelled.getAttribute('aria-label')).toBe('Order history');
      expect(labelled.hasAttribute('aria-labelledby')).toBe(false);
      expect(labelledBy.getAttribute('aria-labelledby')).toBe('history-heading');
      expect(labelledBy.hasAttribute('aria-label')).toBe(false);
    });

    it('removes aria-label when ariaLabel is cleared to undefined', () => {
      const fixture = TestBed.createComponent(AriaHostComponent);
      fixture.detectChanges();
      fixture.componentInstance.label = undefined;
      rerender(fixture);
      expect(lists(fixture)[0].hasAttribute('aria-label')).toBe(false);
    });
  });

  describe('alignment', () => {
    @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
      standalone: true,
      imports: [TimelineComponent],
      template: `
        <med-timeline [value]="events" [layout]="layout" [align]="align" [class]="extraClass">
          @if (withOpposite) {
            <ng-template #opposite let-e><span class="opp">{{ e }}-opp</span></ng-template>
          }
          <ng-template #content let-e>{{ e }}</ng-template>
        </med-timeline>
      `,
    })
    class AlignHostComponent {
      events = ['One', 'Two', 'Three'];
      layout: 'vertical' | 'horizontal' = 'vertical';
      align: 'left' | 'right' | 'alternate' | 'top' | 'bottom' = 'left';
      withOpposite = false;
      extraClass = '';
    }

    function render(configure: (h: AlignHostComponent) => void) {
      const fixture = TestBed.createComponent(AlignHostComponent);
      configure(fixture.componentInstance);
      fixture.detectChanges();
      return fixture;
    }

    // @scenario DAT-084.S1
    it('DAT-084.S1: vertical alternate renders an empty opposite column on every event and reverses odd rows', () => {
      const fixture = render((h) => (h.align = 'alternate'));
      const lis = eventItems(fixture.nativeElement);
      expect(lis).toHaveLength(3);
      for (const li of lis) {
        expect(columnsOf(li)).toEqual(['opposite', 'separator', 'content']);
        expect(column(li, 'opposite').textContent?.trim()).toBe('');
      }
      expect(lis.map(isReversed)).toEqual([false, true, false]);
    });

    // @scenario DAT-084.S2
    it('DAT-084.S2: horizontal alternate renders an empty opposite column and reverses the second event', () => {
      const fixture = render((h) => {
        h.events = ['One', 'Two'];
        h.layout = 'horizontal';
        h.align = 'alternate';
      });
      const lis = eventItems(fixture.nativeElement);
      expect(lis).toHaveLength(2);
      for (const li of lis) {
        expect(columnsOf(li)).toEqual(['opposite', 'separator', 'content']);
        expect(column(li, 'opposite').textContent?.trim()).toBe('');
      }
      expect(lis.map(isReversed)).toEqual([false, true]);
      expect(lis[1].classList.contains('flex-col-reverse')).toBe(true);
    });

    // @scenario DAT-084.S3
    it('DAT-084.S3: right alignment reverses every event and aligns content right and opposite left', () => {
      const fixture = render((h) => {
        h.events = ['One', 'Two'];
        h.align = 'right';
        h.withOpposite = true;
      });
      const lis = eventItems(fixture.nativeElement);
      expect(lis).toHaveLength(2);
      for (const li of lis) {
        expect(isReversed(li)).toBe(true);
        expect(column(li, 'content').classList.contains('text-right')).toBe(true);
        expect(column(li, 'content').classList.contains('text-left')).toBe(false);
        expect(column(li, 'opposite').classList.contains('text-left')).toBe(true);
        expect(column(li, 'opposite').classList.contains('text-right')).toBe(false);
      }
    });

    it('top and bottom in the vertical layout behave as left', () => {
      for (const align of ['top', 'bottom'] as const) {
        const fixture = render((h) => (h.align = align));
        expect(eventItems(fixture.nativeElement)).toHaveLength(3);
        for (const li of eventItems(fixture.nativeElement)) {
          expect(isReversed(li)).toBe(false);
          expect(columnsOf(li)).toEqual(['separator', 'content']);
          expect(column(li, 'content').classList.contains('text-left')).toBe(true);
        }
      }
    });

    it('left and right in the horizontal layout behave as top, and bottom reverses every event', () => {
      for (const align of ['left', 'right', 'top'] as const) {
        const fixture = render((h) => {
          h.layout = 'horizontal';
          h.align = align;
        });
        expect(eventItems(fixture.nativeElement).map(isReversed)).toEqual([false, false, false]);
      }
      const bottom = render((h) => {
        h.layout = 'horizontal';
        h.align = 'bottom';
      });
      const lis = eventItems(bottom.nativeElement);
      expect(lis.map(isReversed)).toEqual([true, true, true]);
      expect(lis.every((li) => li.classList.contains('flex-col-reverse'))).toBe(true);
    });

    it('horizontal columns are not text-aligned right', () => {
      const fixture = render((h) => {
        h.layout = 'horizontal';
        h.align = 'alternate';
        h.withOpposite = true;
      });
      expect(eventItems(fixture.nativeElement)).toHaveLength(3);
      for (const li of eventItems(fixture.nativeElement)) {
        expect(column(li, 'content').classList.contains('text-right')).toBe(false);
        expect(column(li, 'opposite').classList.contains('text-right')).toBe(false);
      }
    });

    it('alternate with an opposite template renders it on every event', () => {
      const fixture = render((h) => {
        h.align = 'alternate';
        h.withOpposite = true;
      });
      const lis = eventItems(fixture.nativeElement);
      expect(lis.map((li) => column(li, 'opposite').textContent?.trim())).toEqual(['One-opp', 'Two-opp', 'Three-opp']);
    });

    it('left with an opposite template aligns the opposite right and the content left', () => {
      const fixture = render((h) => (h.withOpposite = true));
      expect(eventItems(fixture.nativeElement)).toHaveLength(3);
      for (const li of eventItems(fixture.nativeElement)) {
        expect(columnsOf(li)).toEqual(['opposite', 'separator', 'content']);
        expect(isReversed(li)).toBe(false);
        expect(column(li, 'opposite').classList.contains('text-right')).toBe(true);
        expect(column(li, 'content').classList.contains('text-left')).toBe(true);
      }
    });

    it('alternate aligns text toward the marker on each row', () => {
      const fixture = render((h) => (h.align = 'alternate'));
      const [even, odd] = eventItems(fixture.nativeElement);
      expect(column(even, 'opposite').classList.contains('text-right')).toBe(true);
      expect(column(even, 'content').classList.contains('text-left')).toBe(true);
      expect(column(odd, 'opposite').classList.contains('text-left')).toBe(true);
      expect(column(odd, 'content').classList.contains('text-right')).toBe(true);
    });

    it('renders no connector after the last event with alternate', () => {
      const fixture = render((h) => (h.align = 'alternate'));
      const lis = eventItems(fixture.nativeElement);
      expect(column(lis[0], 'separator').querySelectorAll('span')).toHaveLength(2);
      expect(column(lis[2], 'separator').querySelectorAll('span')).toHaveLength(1);
    });

    it('merges the class input on the host', () => {
      const fixture = render((h) => (h.extraClass = 'max-w-md'));
      const host = fixture.nativeElement.querySelector('med-timeline') as HTMLElement;
      expect(host.classList.contains('max-w-md')).toBe(true);
      expect(host.classList.contains('block')).toBe(true);
    });
  });

  // @scenario DAT-084.S4
  it('DAT-084.S4: with align unset and no opposite template the layout stays compact and left-aligned', () => {
    const fixture = create((h) => (h.events = [{ title: 'Ordered' }, { title: 'Shipped' }]));
    const lis = eventItems(fixture.nativeElement);
    expect(lis).toHaveLength(2);
    for (const li of lis) {
      expect(columnsOf(li)).toEqual(['separator', 'content']);
      expect(isReversed(li)).toBe(false);
      expect(column(li, 'content').classList.contains('text-left')).toBe(true);
    }
  });

  describe('template context', () => {
    @Component({
  changeDetection: ChangeDetectionStrategy.Eager,
      standalone: true,
      imports: [TimelineComponent],
      template: `
        <med-timeline [value]="events">
          <ng-template #opposite let-e let-i="index" let-f="first" let-l="last">
            <span class="ctx-opposite">{{ e.title }} {{ i }} {{ f }} {{ l }}</span>
            <span class="ref-opposite" [attr.data-same]="e === events[1]"></span>
          </ng-template>
          <ng-template #marker let-e let-i="index" let-f="first" let-l="last">
            <span class="ctx-marker">{{ e.title }} {{ i }} {{ f }} {{ l }}</span>
            <span class="ref-marker" [attr.data-same]="e === events[1]"></span>
          </ng-template>
          <ng-template #content let-e let-i="index" let-f="first" let-l="last">
            <span class="ctx-content">{{ e.title }} {{ i }} {{ f }} {{ l }}</span>
            <span class="ref-content" [attr.data-same]="e === events[1]"></span>
          </ng-template>
        </med-timeline>
      `,
    })
    class ContextHostComponent {
      events: Event[] = [{ title: 'A' }, { title: 'B' }, { title: 'C' }];
    }

    function texts(root: HTMLElement, selector: string): string[] {
      return Array.from(root.querySelectorAll(selector)).map((el) => (el.textContent ?? '').trim());
    }

    // @scenario DAT-085.S1
    it('DAT-085.S1: content, marker and opposite templates receive the event, index, first and last', () => {
      const fixture = TestBed.createComponent(ContextHostComponent);
      fixture.detectChanges();
      const expected = ['A 0 true false', 'B 1 false false', 'C 2 false true'];
      for (const name of ['content', 'marker', 'opposite']) {
        expect(texts(fixture.nativeElement, `.ctx-${name}`)).toEqual(expected);
        const refs = Array.from(fixture.nativeElement.querySelectorAll(`.ref-${name}`)) as HTMLElement[];
        expect(refs.map((el) => el.getAttribute('data-same'))).toEqual(['false', 'true', 'false']);
      }
    });

    it('a single event is both first and last in every template', () => {
      const fixture = TestBed.createComponent(ContextHostComponent);
      fixture.componentInstance.events = [{ title: 'Only' }];
      fixture.detectChanges();
      for (const name of ['content', 'marker', 'opposite']) {
        expect(texts(fixture.nativeElement, `.ctx-${name}`)).toEqual(['Only 0 true true']);
      }
    });
  });
});
