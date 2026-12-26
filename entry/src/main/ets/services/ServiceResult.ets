export interface ServiceResult<T> {
  data: T | null;
  error: string | null;
}

export interface AuthSession {
  accessToken: string;
  refreshToken: string;
  expiresAt: number;
  userId: string;
  email?: string;
}

/**
 * Native service contracts are defined before wiring network calls.
 * Implementations must use the existing Supabase project with RLS.
 * Never place service-role or provider secrets in this client.
 */
export interface AuthServiceContract {
  restoreSession(): Promise<ServiceResult<AuthSession>>;
  signIn(email: string, password: string): Promise<ServiceResult<AuthSession>>;
  signUp(email: string, password: string): Promise<ServiceResult<AuthSession>>;
  signOut(): Promise<ServiceResult<boolean>>;
}
