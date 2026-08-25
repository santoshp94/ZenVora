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
  programId: number;
  applicationId: number;
  organisationName: string;
  roleId: number;
  roleName: string;
}

export interface LoginResponseDto {
  requiresContextSelection: boolean;
  contexts: LoginContext[] | null;
  message: string | null;
}

export interface AuthResponseDto {
  accessToken: string;
  refreshToken: string;
  expiresAt: string;
  planExpiryWarning: boolean;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

export interface JSONResponse<T> {
  status: boolean;
  code: number;
  message: string;
  data: T;
}
