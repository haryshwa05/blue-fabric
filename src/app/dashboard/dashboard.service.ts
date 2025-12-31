import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { WebhookResponse } from './dashboard.model';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {
  // private webhookUrl = 'http://192.168.1.203:8080/webhook';
  private webhookUrl = 'http://192.168.1.144:8000/webhook';

  constructor(private http: HttpClient) { }

  sendMessageToWebhook(userMessage: string): Observable<string> {
    const payload = { question: userMessage };
    const httpOptions = {
      headers: new HttpHeaders({
        'Content-Type': 'application/json'
      })
    };
    return this.http.post<WebhookResponse>(this.webhookUrl, payload, httpOptions).pipe(
      map(response => response.answer)
    );
  }
}
