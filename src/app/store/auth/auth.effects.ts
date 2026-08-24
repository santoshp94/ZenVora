import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { Router } from '@angular/router';
import { of } from 'rxjs';
import { catchError, map, switchMap, tap } from 'rxjs/operators';
import { AuthService } from '../../core/services/auth.service';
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
            if (res.contexts?.length > 1) {
              return AuthActions.loginMultiContext({ contexts: res.contexts });
            }
            if (res.otpRequired) {
              return AuthActions.loginOtpRequired();
            }
            return AuthActions.loginSuccess({ tokens: res.tokens, user: res.user });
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
          map(res => AuthActions.loginSuccess({ tokens: res.tokens, user: res.user })),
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
          map(res => AuthActions.loginSuccess({ tokens: res.tokens, user: res.user })),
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
