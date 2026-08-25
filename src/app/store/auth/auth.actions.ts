import { createAction, props } from '@ngrx/store';
import { AuthTokens, LoginContext, UserContext } from '../../core/models/app.models';

export const loadGuestToken = createAction('[Auth] Load Guest Token');
export const loadGuestTokenSuccess = createAction('[Auth] Load Guest Token Success', props<{ token: string }>());

export const login = createAction('[Auth] Login', props<{ email: string; password: string }>());
export const loginMultiContext = createAction('[Auth] Login Multi Context', props<{ contexts: LoginContext[] }>());
export const loginOtpRequired = createAction('[Auth] Login OTP Required');

export const verifyOtp = createAction('[Auth] Verify OTP', props<{ otp: string }>());
export const selectContext = createAction('[Auth] Select Context', props<{ applicationId: number }>());

export const loginSuccess = createAction('[Auth] Login Success', props<{ tokens: AuthTokens; user: UserContext; planExpiryWarning: boolean }>());
export const loginFailure = createAction('[Auth] Login Failure', props<{ error: string }>());

export const refreshTokenSuccess = createAction('[Auth] Refresh Token Success', props<{ tokens: AuthTokens }>());

export const logout = createAction('[Auth] Logout');
export const logoutSuccess = createAction('[Auth] Logout Success');
