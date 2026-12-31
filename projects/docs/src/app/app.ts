import { Component, signal } from '@angular/core';
import { SpButton } from 'ui';

@Component({
  imports: [SpButton],
  selector: 'docs-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly dark = signal(false);

  protected toggleTheme(): void {
    this.dark.update((dark) => !dark);
    document.documentElement.dataset['theme'] = this.dark() ? 'dark' : 'light';
  }
}
