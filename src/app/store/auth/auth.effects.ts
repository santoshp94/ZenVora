import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { Router } from '@angular/router';
import { of } from 'rxjs';
import { catchError, map, switchMap, tap } from 'rxjs/operators';
import { AuthService } from '../../core/services/auth.service';
import { AuthTokens } from '../../core/models/app.models';
import * as AuthActions from './auth.actions';

@Injectable()
export class AuthEffects {
  constructor(
    private actions$: Actions,
    private authService: AuthService,
    private router: Router,
  ) {}

  loadGuestToken$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.loadGuestToken),
      switchMap(() =>
        this.authService.getGuestToken().pipe(
          map(token => AuthActions.loadGuestTokenSuccess({ token })),
          catchError(() => of(AuthActions.loginFailure({ error: 'Failed to load guest token' }))),
        )
      ),
    )
  );

  login$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.login),
      switchMap(({ email, password }) =>
        this.authService.login(email, password).pipe(
          map(res => {
            if (res.requiresContextSelection && res.contexts?.length) {
              return AuthActions.loginMultiContext({ contexts: res.contexts });
            }
            return AuthActions.loginOtpRequired();
          }),
          catchError(err => of(AuthActions.loginFailure({ error: err.error?.message ?? 'Login failed' }))),
        )
      ),
    )
  );

  verifyOtp$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.verifyOtp),
      switchMap(({ otp }) =>
        this.authService.verifyOtp(otp).pipe(
          map(res => AuthActions.loginSuccess({
            tokens: toAuthTokens(res),
            planExpiryWarning: res.planExpiryWarning,
          })),
          catchError(err => of(AuthActions.loginFailure({ error: err.error?.message ?? 'OTP verification failed' }))),
        )
      ),
    )
  );

  selectContext$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.selectContext),
      switchMap(({ contextId }) =>
        this.authService.selectContext(contextId).pipe(
          map(res => AuthActions.loginSuccess({
            tokens: toAuthTokens(res),
            planExpiryWarning: res.planExpiryWarning,
          })),
          catchError(err => of(AuthActions.loginFailure({ error: err.error?.message ?? 'Context selection failed' }))),
        )
      ),
    )
  );

  loginSuccess$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.loginSuccess),
      tap(() => this.router.navigate(['/dashboard'])),
    ),
    { dispatch: false }
  );

  logout$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.logout),
      switchMap(() =>
        this.authService.logout().pipe(
          map(() => AuthActions.logoutSuccess()),
          catchError(() => of(AuthActions.logoutSuccess())),
        )
      ),
    )
  );

  logoutSuccess$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.logoutSuccess),
      tap(() => this.router.navigate(['/auth/login'])),
    ),
    { dispatch: false }
  );
}

function toAuthTokens(res: { accessToken: string; refreshToken: string; expiresAt: string }): AuthTokens {
  return { accessToken: res.accessToken, refreshToken: res.refreshToken, expiresAt: res.expiresAt };
}
