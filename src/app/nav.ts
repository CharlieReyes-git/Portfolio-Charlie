import { Component, DestroyRef, afterNextRender, inject, signal } from '@angular/core';
import { ThemeService } from './theme.service';

@Component({
  selector: 'app-nav',
  template: `
    <nav>
      <b>Charlie C. Reyes</b>
      <span>
        @for (l of links; track l.id) {
          <a [href]="'#' + l.id" [class.on]="active() === l.id">{{ l.label }}</a>
        }
        <button class="theme" type="button" aria-label="Switch between light and dark theme" (click)="theme.toggle()">
          {{ theme.mode() === 'dark' ? 'Light' : 'Dark' }}
        </button>
      </span>
    </nav>
  `,
})
export class Nav {
  protected readonly theme = inject(ThemeService);
  protected readonly active = signal('');
  protected readonly links = [
    { id: 'languages', label: 'Languages' },
    { id: 'skills', label: 'Skills' },
    { id: 'work', label: 'Work' },
    { id: 'contact', label: 'Contact' },
  ];

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const io = new IntersectionObserver(
        (entries) => entries.forEach((e) => e.isIntersecting && this.active.set(e.target.id)),
        { rootMargin: '-45% 0px -50% 0px' },
      );
      document.querySelectorAll('section[id]').forEach((s) => io.observe(s));
      destroyRef.onDestroy(() => io.disconnect());
    });
  }
}
