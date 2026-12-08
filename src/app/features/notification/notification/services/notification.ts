import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../../environments/environment.development';
import { NotificationResponse } from '../model/notificationinterface';

@Injectable({
  providedIn: 'root',
})
export class NotificationService {
  private readonly httpClient = inject(HttpClient);

  getNotifications(unread: boolean = false, page: number = 1, limit: number = 10): Observable<NotificationResponse> {
    const params = new HttpParams()
      .set('unread', unread.toString())
      .set('page', page.toString())
      .set('limit', limit.toString());

    return this.httpClient.get<NotificationResponse>(environment.baseUrl + 'notifications', { params });
  }
}
