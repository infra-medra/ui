import { Component, ChangeDetectionStrategy } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { IconComponent } from '../icon/icon.component';
import { MessageSeverity } from '../message/message.styles';
import { InlineMessageComponent } from './inline-message.component';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [InlineMessageComponent],
  template: `
    @for (severity of severities; track severity) {
      <med-inline-message [severity]="severity">{{ severity }} note</med-inline-message>
    }
  `,
})
class HostComponent {
  severities: MessageSeverity[] = ['info', 'success', 'warn', 'danger', 'secondary', 'contrast'];
}

function textColorClass(host: HTMLElement): string | undefined {
  const wrapper = host.querySelector(':scope > span') as HTMLElement;
  return [...wrapper.classList].find((c) => /^text-[a-z]+-\d+$/.test(c));
}

describe('InlineMessageComponent parity', () => {
  function create() {
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    const hosts = [...fixture.nativeElement.querySelectorAll('med-inline-message')] as HTMLElement[];
    return { fixture, hosts };
  }

  // @scenario FBK-003.S1
  it('FBK-003.S1: is an inline polite status region for every severity', () => {
    const { hosts } = create();

    expect(hosts).toHaveLength(6);
    for (const host of hosts) {
      expect(host.getAttribute('role')).toBe('status');
      expect(host.getAttribute('aria-live')).toBe('polite');
      expect(host.classList).toContain('inline-flex');
    }
  });

  // @scenario FBK-003.S2
  it('FBK-003.S2: has no close button', () => {
    const { hosts } = create();

    for (const host of hosts) {
      expect(host.querySelector('button')).toBeNull();
    }
  });

  // @scenario FBK-003.S3
  it('FBK-003.S3: gives secondary and contrast their severity icon and their own text color', () => {
    const { fixture, hosts } = create();
    const [, , , , secondary, contrast] = hosts;
    const iconName = (host: HTMLElement) =>
      (fixture.debugElement.queryAll(By.directive(IconComponent)).find((de) => host.contains(de.nativeElement))!.componentInstance as IconComponent).name();

    expect(iconName(secondary)).toBe('fa-solid fa-comment-dots');
    expect(iconName(contrast)).toBe('fa-solid fa-bullhorn');
    const colors = hosts.map(textColorClass);
    expect(colors[4]).toBeDefined();
    expect(colors[5]).toBeDefined();
    expect(new Set(colors).size).toBe(6);
  });
});
