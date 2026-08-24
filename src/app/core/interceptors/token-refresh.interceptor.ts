import { Injectable } from '@angular/core';
import {
  HttpInterceptor, HttpRequest, HttpHandler,
  HttpEvent, HttpErrorResponse
} from '@angular/common/http';
import { Observable, throwError, BehaviorSubject } from 'rxjs';
import { catchError, filter, switchMap, take } from 'rxjs/operators';
import { Store } from '@ngrx/store';
import { AuthService } from '../services/auth.service';
import { logout, refreshTokenSuccess } from '../../store/auth/auth.actions';

@Injectable()
export class TokenRefreshInterceptor implements HttpInterceptor {
  private refreshing = false;
  private refreshSubject$ = new BehaviorSubject<string | null>(null);

  constructor(private store: Store, private authService: AuthService) {}

  intercept(req: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    return next.handle(req).pipe(
      catchError((err: HttpErrorResponse) => {
        if (err.status !== 401 || req.url.includes('/identity/token')) {
          return throwError(() => err);
        }

        if (this.refreshing) {
          return this.refreshSubject$.pipe(
            filter(t => t !== null),
            take(1),
            switchMap(token => next.handle(this.addToken(req, token!))),
          );
        }

        this.refreshing = true;
        this.refreshSubject$.next(null);

        return this.authService.refreshToken().pipe(
          switchMap(tokens => {
            this.refreshing = false;
            this.refreshSubject$.next(tokens.accessToken);
            this.store.dispatch(refreshTokenSuccess({ tokens }));
            return next.handle(this.addToken(req, tokens.accessToken));
          }),
          catchError(refreshErr => {
            this.refreshing = false;
            this.store.dispatch(logout());
            return throwError(() => refreshErr);
          }),
        );
      }),
    );
  }

  private addToken(req: HttpRequest<unknown>, token: string): HttpRequest<unknown> {
    return req.clone({ setHeaders: { Authorization: `Bearer ${token}` } });
  }
}
