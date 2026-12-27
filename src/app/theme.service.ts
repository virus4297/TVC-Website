import { Injectable } from '@angular/core';

/** Light is the default. A dark choice is remembered in this browser and applied early by index.html. */
@Injectable({ providedIn: 'root' })
export class ThemeService {
  dark = document.documentElement.dataset['theme'] === 'dark';

  constructor() {
    this.apply();
  }

  toggle() {
    this.dark = !this.dark;
    this.apply();
    try {
      localStorage.setItem('theme', this.dark ? 'dark' : 'light');
    } catch {
      // Storage can be blocked. The switch still works for this visit.
    }
  }

  private apply() {
    if (this.dark) {
      document.documentElement.dataset['theme'] = 'dark';
    } else {
      delete document.documentElement.dataset['theme'];
    }
    // Colours the browser bar on phones.
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', this.dark ? '#07060c' : '#ffffff');
  }
}
