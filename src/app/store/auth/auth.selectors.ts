import { createFeatureSelector, createSelector } from '@ngrx/store';
import { AuthState } from './auth.state';

export const selectAuthState = createFeatureSelector<AuthState>('auth');

export const selectUser = createSelector(selectAuthState, s => s.user);
export const selectAccessToken = createSelector(selectAuthState, s => s.tokens?.accessToken ?? null);
export const selectGuestToken = createSelector(selectAuthState, s => s.guestToken);
export const selectIsAuthenticated = createSelector(selectAuthState, s => !!s.tokens && !!s.user);
export const selectLoginContexts = createSelector(selectAuthState, s => s.contexts);
export const selectAuthLoading = createSelector(selectAuthState, s => s.loading);
export const selectAuthError = createSelector(selectAuthState, s => s.error);
export const selectPlanExpiryWarning = createSelector(selectAuthState, s => s.user?.planExpiryWarning ?? false);
