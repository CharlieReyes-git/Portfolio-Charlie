import { Component, computed, inject, signal } from '@angular/core';
import { LANGUAGES } from './data';
import { LanguageStore } from './theme.service';

@Component({
  selector: 'app-languages',
  template: `
    <section id="languages">
      <h2>My languages, in practice</h2>
      <p class="sub">
        Each snippet is a short example I wrote to show how I work in that language. The notes say where I actually use it.
      </p>
      <div class="explorer">
        <div class="tabs" role="tablist" aria-label="Programming languages">
          @for (g of groups; track g.label) {
            <div class="group">{{ g.label }}</div>
            @for (item of g.items; track item.lang.name) {
              <button
                class="tab" type="button" role="tab"
                [style.--c]="item.lang.color"
                [attr.aria-selected]="store.index() === item.i"
                [tabIndex]="store.index() === item.i ? 0 : -1"
                (click)="store.select(item.i)"
                (keydown)="onKey($event, item.i)"
              >{{ item.lang.name }}</button>
            }
          }
        </div>
        <div class="panel" role="tabpanel" aria-live="polite">
          <h3>{{ lang().name }}</h3>
          <span class="tag">{{ lang().group }}</span>
          <p>{{ lang().usedFor }}</p>
          <div class="codewrap">
            <pre><code>{{ lang().code }}</code></pre>
            <button class="copy" type="button" (click)="copy()">{{ copied() ? 'Copied' : 'Copy' }}</button>
          </div>
          <div class="cap">Illustrative example</div>
        </div>
      </div>
    </section>
  `,
})
export class Languages {
  protected readonly store = inject(LanguageStore);
  protected readonly lang = this.store.current;
  protected readonly copied = signal(false);

  protected readonly groups = LANGUAGES.reduce<{ label: string; items: { lang: (typeof LANGUAGES)[number]; i: number }[] }[]>(
    (acc, lang, i) => {
      const last = acc[acc.length - 1];
      if (last && last.label === lang.group) last.items.push({ lang, i });
      else acc.push({ label: lang.group, items: [{ lang, i }] });
      return acc;
    },
    [],
  );

  protected onKey(e: KeyboardEvent, i: number): void {
    const step = ['ArrowDown', 'ArrowRight'].includes(e.key) ? 1 : ['ArrowUp', 'ArrowLeft'].includes(e.key) ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    this.store.select(i + step);
    const tabs = (e.currentTarget as HTMLElement).parentElement!.querySelectorAll<HTMLElement>('button.tab');
    tabs[this.store.index()].focus();
  }

  protected async copy(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.lang().code);
      this.copied.set(true);
      setTimeout(() => this.copied.set(false), 1500);
    } catch {
      /* clipboard blocked: ignore */
    }
  }
}
