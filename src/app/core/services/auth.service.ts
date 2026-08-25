import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { AuthTokens, LoginResponseDto, AuthResponseDto } from '../models/app.models';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private base = `${environment.apiGatewayUrl}/api`;

  constructor(private http: HttpClient) {}

  getGuestToken(): Observable<string> {
    return this.http.post<{ token: string }>(
      `${this.base}/common/guest-token`,
      { programId: environment.programId, applicationId: environment.applicationId }
    ).pipe(map(r => r.token));
  }

  login(email: string, password: string): Observable<LoginResponseDto> {
    return this.http.post<LoginResponseDto>(`${this.base}/member/login`, { email, password });
  }

  verifyOtp(otp: string): Observable<AuthResponseDto> {
    return this.http.post<AuthResponseDto>(`${this.base}/member/login/verify-otp`, { otp });
  }

  selectContext(applicationId: number): Observable<AuthResponseDto> {
    return this.http.post<AuthResponseDto>(`${this.base}/member/login/select-context`, { applicationId });
  }

  refreshToken(): Observable<AuthTokens> {
    return this.http.post<AuthTokens>(`${this.base}/identity/token/refresh`, {});
  }

  logout(): Observable<void> {
    return this.http.post<void>(`${this.base}/member/logout`, {});
  }
}
