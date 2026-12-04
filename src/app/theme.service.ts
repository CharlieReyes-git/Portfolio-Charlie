import { Injectable, computed, effect, signal } from '@angular/core';
import { LANGUAGES } from './data';

export type ThemeMode = 'dark' | 'light';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  readonly mode = signal<ThemeMode>(
    window.matchMedia?.('(prefers-color-scheme: light)').matches ? 'light' : 'dark',
  );

  constructor() {
    effect(() => document.documentElement.setAttribute('data-theme', this.mode()));
  }

  toggle(): void {
    this.mode.update((m) => (m === 'dark' ? 'light' : 'dark'));
  }
}

/** Shared state: which language is selected. Drives the hero word, the accent color and the code panel. */
@Injectable({ providedIn: 'root' })
export class LanguageStore {
  readonly index = signal(0);
  readonly current = computed(() => LANGUAGES[this.index()]);

  constructor() {
    effect(() => document.documentElement.style.setProperty('--a', this.current().color));
  }

  select(i: number): void {
    this.index.set((i + LANGUAGES.length) % LANGUAGES.length);
  }
}
