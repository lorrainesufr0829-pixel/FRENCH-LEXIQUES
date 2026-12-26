import { http } from '@kit.NetworkKit';
import { distributedKVStore } from '@kit.ArkData';
import { common } from '@kit.AbilityKit';
import { BusinessError } from '@kit.BasicServicesKit';

export interface AuthUser {
  id: string;
  email: string;
}

export interface AuthSession {
  accessToken: string;
  refreshToken: string;
  expiresAt: number;
  user: AuthUser;
}

interface AuthResponse {
  access_token?: string;
  refresh_token?: string;
  expires_in?: number;
  user?: AuthUser;
  msg?: string;
  message?: string;
  error_description?: string;
  error?: string;
}

export class AuthService {
  private static readonly SUPABASE_URL: string = 'https://uccznppecrkdbgykrucx.supabase.co';
  private static readonly PUBLIC_KEY: string = 'sb_publishable_TWW6H1Xuq8gXp1xgDRKSbA_Gq2aNXwA';
  private static readonly SESSION_KEY: string = 'rexique.auth.session.v1';
  private static kvManager: distributedKVStore.KVManager | undefined = undefined;
  private static kvStore: distributedKVStore.SingleKVStore | undefined = undefined;
  private static session: AuthSession | undefined = undefined;

  static async initialize(context: common.UIAbilityContext): Promise<void> {
    if (AuthService.kvStore) {
      return;
    }
    if (!AuthService.kvManager) {
      AuthService.kvManager = distributedKVStore.createKVManager({
        context: context,
        bundleName: 'com.rexique.app'
      });
    }
    return new Promise<void>((resolve, reject) => {
      const options: distributedKVStore.Options = {
        createIfMissing: true,
        encrypt: true,
        backup: false,
        autoSync: false,
        kvStoreType: distributedKVStore.KVStoreType.SINGLE_VERSION,
        securityLevel: distributedKVStore.SecurityLevel.S3
      };
      AuthService.kvManager?.getKVStore<distributedKVStore.SingleKVStore>(
        'rexique_auth_secure_store',
        options,
        (error: BusinessError, store: distributedKVStore.SingleKVStore) => {
          if (error) {
            reject(new Error('安全会话存储初始化失败：' + error.message));
            return;
          }
          AuthService.kvStore = store;
          resolve();
        }
      );
    });
  }

  private static async send(path: string, payload?: Object, accessToken?: string): Promise<AuthResponse> {
    const request = http.createHttp();
    try {
      const headers: Record<string, string> = {
        'Content-Type': 'application/json',
        'apikey': AuthService.PUBLIC_KEY
      };
      if (accessToken) {
        headers['Authorization'] = 'Bearer ' + accessToken;
      } else {
        headers['Authorization'] = 'Bearer ' + AuthService.PUBLIC_KEY;
      }
      const response = await request.request(AuthService.SUPABASE_URL + path, {
        method: http.RequestMethod.POST,
        header: headers,
        extraData: payload ? JSON.stringify(payload) : '',
        connectTimeout: 20000,
        readTimeout: 20000
      });
      const responseText = String(response.result);
      let data: AuthResponse = {};
      if (response.responseCode === 204 || !responseText) {
        return data;
      }
      try {
        data = JSON.parse(responseText) as AuthResponse;
      } catch (_) {
        throw new Error('认证服务器返回了无法识别的数据。');
      }
      if (response.responseCode < 200 || response.responseCode >= 300) {
        const detail = data.msg || data.message || data.error_description || data.error;
        throw new Error(AuthService.translateError(detail || ('HTTP ' + response.responseCode)));
      }
      return data;
    } finally {
      request.destroy();
    }
  }

  private static translateError(message: string): string {
    const value = String(message || '');
    if (value.indexOf('Invalid login credentials') >= 0) return '邮箱或密码错误，请检查后重试。';
    if (value.indexOf('Email not confirmed') >= 0) return '邮箱尚未验证，请先完成邮箱验证。';
    if (value.indexOf('User already registered') >= 0) return '该邮箱已注册，请直接登录。';
    if (value.indexOf('Password should be at least 6 characters') >= 0) return '密码至少需要 6 个字符。';
    if (value.indexOf('Unable to validate email address') >= 0) return '邮箱地址格式无效，请检查后重试。';
    if (value.indexOf('Email rate limit exceeded') >= 0) return '邮件发送过于频繁，请稍后再试。';
    if (value.indexOf('Network') >= 0 || value.indexOf('timeout') >= 0) return '网络连接异常或请求超时，请检查网络后重试。';
    return value || '操作失败，请稍后重试。';
  }

  private static async saveSession(session: AuthSession): Promise<void> {
    if (!AuthService.kvStore) throw new Error('安全会话存储尚未初始化。');
    await new Promise<void>((resolve, reject) => {
      AuthService.kvStore?.put(AuthService.SESSION_KEY, JSON.stringify(session), (error: BusinessError) => {
        if (error) reject(new Error('保存登录状态失败：' + error.message));
        else resolve();
      });
    });
    AuthService.session = session;
  }

  private static async clearSession(): Promise<void> {
    AuthService.session = undefined;
    if (!AuthService.kvStore) return;
    await new Promise<void>((resolve) => {
      AuthService.kvStore?.delete(AuthService.SESSION_KEY, (_error: BusinessError) => resolve());
    });
  }

  private static async persistResponse(data: AuthResponse): Promise<AuthSession> {
    if (!data.access_token || !data.refresh_token || !data.user) {
      throw new Error('认证成功，但服务器未返回完整会话信息。');
    }
    const session: AuthSession = {
      accessToken: data.access_token,
      refreshToken: data.refresh_token,
      expiresAt: Date.now() + Number(data.expires_in || 3600) * 1000,
      user: data.user
    };
    await AuthService.saveSession(session);
    return session;
  }

  static async signIn(email: string, password: string): Promise<AuthSession> {
    const data = await AuthService.send('/auth/v1/token?grant_type=password', {
      email: email.trim(),
      password: password
    });
    return AuthService.persistResponse(data);
  }

  static async signUp(email: string, password: string): Promise<boolean> {
    const redirect = encodeURIComponent('https://lorrainesufr0829-pixel.github.io/FRENCH-LEXIQUES/auth-callback.html');
    const data = await AuthService.send('/auth/v1/signup?redirect_to=' + redirect, {
      email: email.trim(),
      password: password,
      data: { display_name: email.trim().split('@')[0] }
    });
    if (data.access_token && data.refresh_token && data.user) {
      await AuthService.persistResponse(data);
      return false;
    }
    return true;
  }

  static async resendConfirmation(email: string): Promise<void> {
    const redirect = encodeURIComponent('https://lorrainesufr0829-pixel.github.io/FRENCH-LEXIQUES/auth-callback.html');
    await AuthService.send('/auth/v1/resend?redirect_to=' + redirect, {
      type: 'signup',
      email: email.trim()
    });
  }

  static async resetPassword(email: string): Promise<void> {
    const redirect = encodeURIComponent('https://lorrainesufr0829-pixel.github.io/FRENCH-LEXIQUES/auth-callback.html');
    await AuthService.send('/auth/v1/recover?redirect_to=' + redirect, {
      email: email.trim()
    });
  }

  static async restoreSession(): Promise<AuthSession | undefined> {
    if (!AuthService.kvStore) throw new Error('安全会话存储尚未初始化。');
    if (AuthService.session && AuthService.session.expiresAt > Date.now() + 60000) {
      return AuthService.session;
    }
    const stored = await new Promise<string | undefined>((resolve) => {
      AuthService.kvStore?.get(AuthService.SESSION_KEY, (error: BusinessError, value: string | number | boolean | Uint8Array) => {
        if (error || typeof value !== 'string') resolve(undefined);
        else resolve(value);
      });
    });
    if (!stored) return undefined;
    let previous: AuthSession;
    try {
      previous = JSON.parse(stored) as AuthSession;
    } catch (_) {
      await AuthService.clearSession();
      return undefined;
    }
    if (!previous.refreshToken) {
      await AuthService.clearSession();
      return undefined;
    }
    try {
      const data = await AuthService.send('/auth/v1/token?grant_type=refresh_token', {
        refresh_token: previous.refreshToken
      });
      return await AuthService.persistResponse(data);
    } catch (error) {
      const detail = error instanceof Error ? error.message : String(error);
      if (/refresh token|invalid grant|session not found/i.test(detail)) {
        await AuthService.clearSession();
        return undefined;
      }
      // Keep the encrypted refresh token on transient network/server failures.
      throw error;
    }
  }

  static async signOut(): Promise<void> {
    const current = AuthService.session || await AuthService.restoreSession();
    if (current) {
      try {
        await AuthService.send('/auth/v1/logout', {}, current.accessToken);
      } finally {
        await AuthService.clearSession();
      }
    } else {
      await AuthService.clearSession();
    }
  }

  static getCurrentUser(): AuthUser | undefined {
    return AuthService.session?.user;
  }
}
