export interface TenantTheme {
  programId: number;
  appType: 'individual' | 'organisation';
  organisationName?: string;
  bannerUrl?: string;
  bannerText?: string;
  logoUrl?: string;
  primaryColour?: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
  expiresAt: string;
}

export interface UserContext {
  userId: number;
  programId: number;
  organisationId?: number;
  organisationName?: string;
  roleId: number;
  roleName: string;
  firstName: string;
  lastName: string;
  userType: 'Individual' | 'OrganisationMember';
  planExpiryWarning: boolean;
}

export interface LoginContext {
  contextId: number;
  programId: number;
  organisationName: string;
  roleId: number;
  roleName: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}
