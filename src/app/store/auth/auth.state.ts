import { AuthTokens, LoginContext, UserContext } from '../../core/models/app.models';

export interface AuthState {
  tokens: AuthTokens | null;
  user: UserContext | null;
  planExpiryWarning: boolean;
  contexts: LoginContext[];
  guestToken: string | null;
  loading: boolean;
  error: string | null;
}

export const initialAuthState: AuthState = {
  tokens: null,
  user: null,
  planExpiryWarning: false,
  contexts: [],
  guestToken: null,
  loading: false,
  error: null,
};
