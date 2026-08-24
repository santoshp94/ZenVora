import { Injectable } from '@angular/core';
import { HttpClient, HttpContext } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { AuthTokens, UserContext, LoginContext } from '../models/app.models';
import { SKIP_ENCRYPTION } from '../interceptors/gateway.interceptor';
import { environment } from '../../../environments/environment';

interface LoginResponse {
  otpRequired: boolean;
  contexts: LoginContext[];
  tokens: AuthTokens;
  user: UserContext;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private base = `${environment.apiGatewayUrl}/api`;

  constructor(private http: HttpClient) {}

  getGuestToken(): Observable<string> {
    return this.http.post<{ token: string }>(
      `${this.base}/common/guest-token`,
      { programId: environment.programId, applicationId: environment.applicationId },
      { context: new HttpContext().set(SKIP_ENCRYPTION, true) }
    ).pipe(map(r => r.token));
  }

  login(email: string, password: string): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.base}/member/login`, { email, password });
  }

  verifyOtp(otp: string): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.base}/member/login/verify-otp`, { otp });
  }

  selectContext(contextId: number): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.base}/member/login/select-context`, { contextId });
  }

  refreshToken(): Observable<AuthTokens> {
    return this.http.post<AuthTokens>(`${this.base}/identity/token/refresh`, {});
  }

  logout(): Observable<void> {
    return this.http.post<void>(`${this.base}/member/logout`, {});
  }
}
