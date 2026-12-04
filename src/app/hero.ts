import { Component, inject } from '@angular/core';
import { LanguageStore } from './theme.service';

@Component({
  selector: 'app-hero',
  template: `
    <header class="hero">
      <div>
        <h1>I build with <em>{{ store.current().name }}</em>.</h1>
        <p class="lead">
          Software engineer building secure web apps, APIs and data tools. Remote, from Lipa City, Philippines.
          Pick a language below and see how I use it.
        </p>
        <a class="btn" href="#languages">Explore my languages</a>
        <a class="btn alt" href="#contact">Hire me</a>
      </div>
      <img class="photo" src="photo.jpg" alt="Portrait of Charlie C. Reyes" width="250" height="250" />
    </header>
  `,
})
export class Hero {
  protected readonly store = inject(LanguageStore);
}
