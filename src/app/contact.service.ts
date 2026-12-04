import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { API_URL, EMAIL } from './config';

export interface ContactMessage { name: string; email: string; message: string; website: string; }

@Injectable({ providedIn: 'root' })
export class ContactService {
  private readonly http = inject(HttpClient);
  readonly hasBackend = API_URL.length > 0;

  send(msg: ContactMessage): Observable<{ ok: boolean }> {
    return this.http.post<{ ok: boolean }>(API_URL, msg);
  }

  /** Used until the backend address is set: opens the visitor's email app. */
  mailtoLink(msg: ContactMessage): string {
    const body = `Hi Charlie,\n\n${msg.message}\n\nFrom: ${msg.name} (${msg.email})`;
    return `mailto:${EMAIL}?subject=${encodeURIComponent('Project inquiry from ' + msg.name)}&body=${encodeURIComponent(body)}`;
  }
}
