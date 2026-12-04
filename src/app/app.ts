import { Component } from '@angular/core';
import { Contact } from './contact';
import { Hero } from './hero';
import { Languages } from './languages';
import { Nav } from './nav';
import { Skills } from './skills';
import { Work } from './work';

@Component({
  selector: 'app-root',
  imports: [Nav, Hero, Languages, Skills, Work, Contact],
  template: `
    <div class="wrap">
      <app-nav />
      <app-hero />
      <app-languages />
      <app-skills />
      <app-work />
      <app-contact />
      <footer>BS Computer Engineering, STI College Lipa. &copy; 2026 Charlie C. Reyes</footer>
    </div>
  `,
})
export class App {}
