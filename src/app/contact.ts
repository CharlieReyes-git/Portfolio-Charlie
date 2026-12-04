import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { EMAIL } from './config';
import { ContactService } from './contact.service';

@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule],
  template: `
    <section id="contact">
      <h2>Let's build something</h2>
      <p class="sub">Tell me what you need and your timeline. I will reply with how I would approach it.</p>
      <form [formGroup]="form" (ngSubmit)="submit()">
        <div>
          <label for="n">Your name</label>
          <input id="n" formControlName="name" autocomplete="name" />
        </div>
        <div>
          <label for="e">Your email</label>
          <input id="e" type="email" formControlName="email" autocomplete="email" />
        </div>
        <div>
          <label for="m">What do you need built?</label>
          <textarea id="m" rows="5" formControlName="message"></textarea>
        </div>
        <div class="trap" aria-hidden="true">
          <label for="website">Leave this empty</label>
          <input id="website" formControlName="website" tabindex="-1" autocomplete="off" />
        </div>
        <div class="row">
          <button class="btn" type="submit" [disabled]="sending()">{{ sending() ? 'Sending...' : 'Send message' }}</button>
          <button class="btn alt" type="button" (click)="copyEmail()">Copy my email</button>
        </div>
        <div class="status" role="status">{{ status() }}</div>
      </form>
    </section>
  `,
})
export class Contact {
  private readonly api = inject(ContactService);
  protected readonly sending = signal(false);
  protected readonly status = signal('');

  protected readonly form = inject(FormBuilder).nonNullable.group({
    name: ['', [Validators.required, Validators.maxLength(100)]],
    email: ['', [Validators.required, Validators.email, Validators.maxLength(150)]],
    message: ['', [Validators.required, Validators.maxLength(3000)]],
    website: [''],
  });

  protected submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.status.set('Please fill in your name, a valid email and a message.');
      return;
    }
    const msg = this.form.getRawValue();
    if (!this.api.hasBackend) {
      window.location.href = this.api.mailtoLink(msg);
      this.status.set('Your email app should open with the message ready to send.');
      return;
    }
    this.sending.set(true);
    this.status.set('Sending...');
    this.api.send(msg).subscribe({
      next: () => {
        this.status.set('Thank you! Your message was sent. I will reply to your email soon.');
        this.form.reset();
        this.sending.set(false);
      },
      error: (err: HttpErrorResponse) => {
        this.status.set(err.error?.error ?? 'Could not send right now. Please use the Copy my email button.');
        this.sending.set(false);
      },
    });
  }

  protected async copyEmail(): Promise<void> {
    try {
      await navigator.clipboard.writeText(EMAIL);
      this.status.set(`Email copied: ${EMAIL}`);
    } catch {
      this.status.set(`My email: ${EMAIL}`);
    }
  }
}
