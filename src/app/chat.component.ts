import { Component } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ChatResponse, FormService } from './form.service';

interface Turn { who: 'You' | 'Assistant'; text: string; trace?: string[]; plot?: ChatResponse['plot']; }

@Component({
  selector: 'app-chat',
  templateUrl: './chat.component.html',
  styleUrls: ['./chat.component.css']
})
export class ChatComponent {
  turns: Turn[] = [];
  text = '';
  busy = false;
  pending = false;
  private threadId: string | null = null;

  constructor(private api: FormService) { }

  send() {
    const message = this.text.trim();
    if (!message || this.busy || this.pending) return;
    this.turns.push({ who: 'You', text: message });
    this.text = '';
    this.handle(this.api.chat(message, this.threadId));
  }

  decide(approved: boolean) {
    this.pending = false;
    this.turns.push({ who: 'You', text: approved ? 'Run anyway' : 'Cancel' });
    this.handle(this.api.approve(this.threadId!, approved));
  }

  private handle(request: Observable<ChatResponse>) {
    this.busy = true;
    request.subscribe({
      next: r => {
        this.busy = false;
        this.threadId = r.thread_id;
        this.pending = r.status === 'needs_approval';
        this.turns.push({ who: 'Assistant', text: r.answer, trace: r.trace, plot: r.plot });
      },
      error: (e: HttpErrorResponse) => {
        this.busy = false;
        this.turns.push({ who: 'Assistant', text: typeof e.error?.detail === 'string' ? e.error.detail : e.message });
      }
    });
  }
}
