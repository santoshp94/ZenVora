import { createReducer, on } from '@ngrx/store';
import { AuthState, initialAuthState } from './auth.state';
import * as AuthActions from './auth.actions';

export const authReducer = createReducer(
  initialAuthState,

  on(AuthActions.login, state => ({ ...state, loading: true, error: null })),

  on(AuthActions.loadGuestTokenSuccess, (state, { token }) => ({ ...state, guestToken: token })),

  on(AuthActions.loginMultiContext, (state, { contexts }) => ({
    ...state, loading: false, contexts,
  })),

  on(AuthActions.loginSuccess, (state, { tokens, user, planExpiryWarning }) => ({
    ...state, loading: false, tokens, user, planExpiryWarning, contexts: [], error: null,
  })),

  on(AuthActions.loginFailure, (state, { error }) => ({
    ...state, loading: false, error,
  })),

  on(AuthActions.refreshTokenSuccess, (state, { tokens }) => ({
    ...state, tokens,
  })),

  on(AuthActions.logoutSuccess, () => initialAuthState),
);
