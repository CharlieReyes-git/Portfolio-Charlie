import { Component, computed, signal } from '@angular/core';
import { SKILLS, SKILL_FILTERS } from './data';

@Component({
  selector: 'app-skills',
  template: `
    <section id="skills">
      <h2>Skills at a glance</h2>
      <p class="sub">Filter by area to see the tools behind the languages.</p>
      <div class="filters" role="group" aria-label="Filter skills">
        @for (f of filters; track f) {
          <button class="chip" type="button" [attr.aria-pressed]="filter() === f" (click)="filter.set(f)">{{ f }}</button>
        }
      </div>
      <div class="skillgrid">
        @for (s of visible(); track s.name) {
          <div class="sk"><b>{{ s.name }}</b><small>{{ s.note }}</small></div>
        }
      </div>
    </section>
  `,
})
export class Skills {
  protected readonly filters = SKILL_FILTERS;
  protected readonly filter = signal('All');
  protected readonly visible = computed(() =>
    this.filter() === 'All' ? SKILLS : SKILLS.filter((s) => s.category === this.filter()),
  );
}
