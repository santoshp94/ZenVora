import { AuthTokens, UserContext, LoginContext } from '../../core/models/app.models';

export interface AuthState {
  tokens: AuthTokens | null;
  user: UserContext | null;
  contexts: LoginContext[];
  guestToken: string | null;
  loading: boolean;
  error: string | null;
}

export const initialAuthState: AuthState = {
  tokens: null,
  user: null,
  contexts: [],
  guestToken: null,
  loading: false,
  error: null,
};
