import { Component, signal } from '@angular/core';
import { ContextMenuDirective, type TieredMenuItem } from '@medra.dev/ui';

interface User {
  readonly id: number;
  readonly name: string;
  readonly role: 'Admin' | 'Member' | 'Guest';
}

@Component({
  selector: 'app-context-menu-command-demo',
  imports: [ContextMenuDirective],
  templateUrl: './context-menu-command.demo.html',
})
export class ContextMenuCommandDemo {
  protected readonly users = signal<User[]>([
    { id: 1, name: 'Ana Souza', role: 'Member' },
    { id: 2, name: 'Bruno Lima', role: 'Guest' },
    { id: 3, name: 'Carla Dias', role: 'Admin' },
  ]);
  protected readonly highlighted = signal<number | null>(null);
  protected readonly items: TieredMenuItem[] = [
    { label: 'Make admin', command: () => this.setRole('Admin') },
    { label: 'Make member', command: () => this.setRole('Member') },
    { separator: true },
    {
      label: 'Remove',
      class: 'text-danger-600 dark:text-danger-400',
      command: () => this.remove(),
    },
  ];

  protected open(menu: ContextMenuDirective, user: User, event: MouseEvent): void {
    // show() first: it closes a menu that is still open, and that menu's (hidden) clears the
    // highlight, so highlighting before it would lose the row on a second right-click.
    menu.show(event);
    this.highlighted.set(user.id);
  }

  protected openFromKeyboard(menu: ContextMenuDirective, user: User, event: KeyboardEvent): void {
    if (event.key !== 'ContextMenu' && !(event.shiftKey && event.key === 'F10')) {
      return;
    }
    menu.show(event.currentTarget as HTMLElement, () => event.preventDefault());
    this.highlighted.set(user.id);
  }

  private setRole(role: User['role']): void {
    const id = this.highlighted();
    this.users.update((users) => users.map((user) => (user.id === id ? { ...user, role } : user)));
  }

  private remove(): void {
    const id = this.highlighted();
    this.users.update((users) => users.filter((user) => user.id !== id));
  }
}
