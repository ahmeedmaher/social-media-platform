import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../../environments/environment.development';
import { ProfileResponse, SuggestionsResponse } from '../model/profileinterface';

@Injectable({
  providedIn: 'root',
})
export class ProfileService {
  private readonly httpClient = inject(HttpClient);

  getMyProfile(): Observable<ProfileResponse> {
    return this.httpClient.get<ProfileResponse>(environment.baseUrl + 'users/profile-data');
  }

  getSuggestions(limit: number = 10): Observable<SuggestionsResponse> {
    const params = new HttpParams().set('limit', limit.toString());
    return this.httpClient.get<SuggestionsResponse>(environment.baseUrl + 'users/suggestions', { params });
  }

  getUserProfile(userId: string): Observable<ProfileResponse> {
    return this.httpClient.get<ProfileResponse>(environment.baseUrl + `users/${encodeURIComponent(userId)}/profile`);
  }
}
