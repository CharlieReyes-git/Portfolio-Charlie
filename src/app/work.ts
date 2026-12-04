import { Component } from '@angular/core';
import { JOBS } from './data';

@Component({
  selector: 'app-work',
  template: `
    <section id="work">
      <h2>Where I use them</h2>
      <div class="jobs">
        @for (job of jobs; track job.title) {
          <details class="job" open>
            <summary>
              <h3>{{ job.title }}</h3>
              <div class="m">{{ job.meta }}</div>
            </summary>
            <ul>
              @for (b of job.bullets; track b) {
                <li>{{ b }}</li>
              }
            </ul>
          </details>
        }
      </div>
    </section>
  `,
})
export class Work {
  protected readonly jobs = JOBS;
}
