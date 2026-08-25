import { AuthTokens, LoginContext, UserContext } from '../../core/models/app.models';

export interface AuthState {
  tokens: AuthTokens | null;
  user: UserContext | null;
  planExpiryWarning: boolean;
  contexts: LoginContext[];
  loading: boolean;
  error: string | null;
}

export const initialAuthState: AuthState = {
  tokens: null,
  user: null,
  planExpiryWarning: false,
  contexts: [],
  loading: false,
  error: null,
};
