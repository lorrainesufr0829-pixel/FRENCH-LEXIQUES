import http from "@ohos:net.http";
import distributedKVStore from "@ohos:data.distributedKVStore";
import type common from "@ohos:app.ability.common";
import type { BusinessError } from "@ohos:base";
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
interface AuthUserMetadata {
    display_name: string;
}
interface AuthRequestPayload {
    email?: string;
    password?: string;
    data?: AuthUserMetadata;
    type?: string;
    token_hash?: string;
    refresh_token?: string;
}
interface AuthResponse {
    access_token?: string;
    refresh_token?: string;
    expires_in?: number;
    user?: AuthUser;
    id?: string;
    email?: string;
    msg?: string;
    message?: string;
    error_description?: string;
    error?: string;
}
export class AuthService {
    private static readonly SUPABASE_URL: string = 'https://uccznppecrkdbgykrucx.supabase.co';
    private static readonly PUBLIC_KEY: string = 'sb_publishable_TWW6H1Xuq8gXp1xgDRKSbA_Gq2aNXwA';
    private static readonly SESSION_KEY: string = 'rexique.auth.session.v1';
    private static readonly AUTH_REDIRECT: string = 'rexique://auth/callback';
    private static kvManager: distributedKVStore.KVManager | undefined = undefined;
    private static kvStore: distributedKVStore.SingleKVStore | undefined = undefined;
    private static session: AuthSession | undefined = undefined;
    private static sessionExpiredHandler: (() => void) | undefined = undefined;
    static async initialize(context: common.UIAbilityContext): Promise<void> {
        if (AuthService.kvStore)
            return;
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
            AuthService.kvManager?.getKVStore<distributedKVStore.SingleKVStore>('rexique_auth_secure_store', options, (error: BusinessError, store: distributedKVStore.SingleKVStore) => {
                if (error) {
                    reject(new Error('安全会话存储初始化失败：' + error.message));
                    return;
                }
                AuthService.kvStore = store;
                resolve();
            });
        });
    }
    private static async send(path: string, payload?: AuthRequestPayload, accessToken?: string, method: http.RequestMethod = http.RequestMethod.POST): Promise<AuthResponse> {
        const request = http.createHttp();
        try {
            const headers: Record<string, string> = {
                'Content-Type': 'application/json',
                'apikey': AuthService.PUBLIC_KEY,
                'Authorization': accessToken ? 'Bearer ' + accessToken : 'Bearer ' + AuthService.PUBLIC_KEY
            };
            const response = await request.request(AuthService.SUPABASE_URL + path, {
                method: method,
                header: headers,
                extraData: payload ? JSON.stringify(payload) : '',
                connectTimeout: 20000,
                readTimeout: 20000
            });
            const responseText = String(response.result);
            let data: AuthResponse = {};
            if (response.responseCode === 204 || !responseText)
                return data;
            try {
                data = JSON.parse(responseText) as AuthResponse;
            }
            catch (_) {
                throw new Error('认证服务器返回了无法识别的数据。');
            }
            if (response.responseCode < 200 || response.responseCode >= 300) {
                const detail = data.msg || data.message || data.error_description || data.error;
                throw new Error(AuthService.translateError(detail || ('HTTP ' + response.responseCode)));
            }
            return data;
        }
        finally {
            request.destroy();
        }
    }
    private static translateError(message: string): string {
        const value = String(message || '');
        if (value.indexOf('Invalid login credentials') >= 0)
            return '邮箱或密码错误，请检查后重试。';
        if (value.indexOf('Email not confirmed') >= 0)
            return '邮箱尚未验证，请先完成邮箱验证。';
        if (value.indexOf('User already registered') >= 0)
            return '该邮箱已注册，请直接登录。';
        if (value.indexOf('Password should be at least 6 characters') >= 0)
            return '密码至少需要 6 个字符。';
        if (value.indexOf('Unable to validate email address') >= 0)
            return '邮箱地址格式无效，请检查后重试。';
        if (value.indexOf('Email rate limit exceeded') >= 0)
            return '邮件发送过于频繁，请稍后再试。';
        if (value.indexOf('Network') >= 0 || value.indexOf('timeout') >= 0)
            return '网络连接异常或请求超时，请检查网络后重试。';
        return value || '操作失败，请稍后重试。';
    }
    private static async saveSession(session: AuthSession): Promise<void> {
        if (!AuthService.kvStore)
            throw new Error('安全会话存储尚未初始化。');
        await new Promise<void>((resolve, reject) => {
            AuthService.kvStore?.put(AuthService.SESSION_KEY, JSON.stringify(session), (error: BusinessError) => {
                if (error)
                    reject(new Error('保存登录状态失败：' + error.message));
                else
                    resolve();
            });
        });
        AuthService.session = session;
    }
    private static async clearSession(): Promise<void> {
        AuthService.session = undefined;
        if (!AuthService.kvStore)
            return;
        await new Promise<void>((resolve) => {
            AuthService.kvStore?.delete(AuthService.SESSION_KEY, (_error: BusinessError) => resolve());
        });
    }
    private static async persistResponse(data: AuthResponse): Promise<AuthSession> {
        const user = data.user || (data.id && data.email ? { id: data.id, email: data.email } : undefined);
        if (!data.access_token || !data.refresh_token || !user) {
            throw new Error('认证成功，但服务器未返回完整会话信息。');
        }
        const session: AuthSession = {
            accessToken: data.access_token,
            refreshToken: data.refresh_token,
            expiresAt: Date.now() + Number(data.expires_in || 3600) * 1000,
            user: user
        };
        await AuthService.saveSession(session);
        return session;
    }
    private static readUriParams(value: string): Record<string, string> {
        const result: Record<string, string> = {};
        const parts = value.split('#');
        const queryPart = parts[0].indexOf('?') >= 0 ? parts[0].substring(parts[0].indexOf('?') + 1) : '';
        const fragmentPart = parts.length > 1 ? parts[1] : '';
        const combined = queryPart + (queryPart && fragmentPart ? '&' : '') + fragmentPart;
        combined.split('&').forEach((item: string) => {
            if (!item)
                return;
            const separator = item.indexOf('=');
            const rawKey = separator >= 0 ? item.substring(0, separator) : item;
            const rawValue = separator >= 0 ? item.substring(separator + 1) : '';
            try {
                result[decodeURIComponent(rawKey.replace(/\+/g, ' '))] =
                    decodeURIComponent(rawValue.replace(/\+/g, ' '));
            }
            catch (_) {
                result[rawKey] = rawValue;
            }
        });
        return result;
    }
    static async handleRedirectUri(uri: string): Promise<string> {
        if (!uri || uri.toLowerCase().indexOf('rexique://auth/callback') !== 0) {
            throw new Error('这不是有效的 Rexique 认证回调地址。');
        }
        const params = AuthService.readUriParams(uri);
        if (params['error'] || params['error_description']) {
            throw new Error(AuthService.translateError(params['error_description'] || params['error']));
        }
        const tokenHash = params['token_hash'];
        const callbackType = params['type'] || 'email';
        if (tokenHash) {
            const verified = await AuthService.send('/auth/v1/verify', {
                token_hash: tokenHash,
                type: callbackType
            });
            await AuthService.persistResponse(verified);
            return callbackType;
        }
        const accessToken = params['access_token'];
        const refreshToken = params['refresh_token'];
        if (!accessToken || !refreshToken) {
            throw new Error('验证链接无效或已过期，请重新发送验证邮件。');
        }
        const user = await AuthService.send('/auth/v1/user', undefined, accessToken, http.RequestMethod.GET);
        const response: AuthResponse = {
            access_token: accessToken,
            refresh_token: refreshToken,
            expires_in: Number(params['expires_in'] || 3600),
            id: user.id,
            email: user.email
        };
        await AuthService.persistResponse(response);
        return callbackType;
    }
    static async signIn(email: string, password: string): Promise<AuthSession> {
        const data = await AuthService.send('/auth/v1/token?grant_type=password', {
            email: email.trim(),
            password: password
        });
        return AuthService.persistResponse(data);
    }
    static async signUp(email: string, password: string): Promise<boolean> {
        const redirect = encodeURIComponent(AuthService.AUTH_REDIRECT);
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
        const redirect = encodeURIComponent(AuthService.AUTH_REDIRECT);
        await AuthService.send('/auth/v1/resend?redirect_to=' + redirect, {
            type: 'signup',
            email: email.trim()
        });
    }
    static async resetPassword(email: string): Promise<void> {
        const redirect = encodeURIComponent(AuthService.AUTH_REDIRECT);
        await AuthService.send('/auth/v1/recover?redirect_to=' + redirect, {
            email: email.trim()
        });
    }
    static async updatePassword(password: string): Promise<void> {
        const current = await AuthService.getValidSession();
        await AuthService.send('/auth/v1/user', { password: password }, current.accessToken, http.RequestMethod.PUT);
    }
    static async restoreSession(): Promise<AuthSession | undefined> {
        if (!AuthService.kvStore)
            throw new Error('安全会话存储尚未初始化。');
        if (AuthService.session && AuthService.session.expiresAt > Date.now() + 60000) {
            return AuthService.session;
        }
        const stored = await new Promise<string | undefined>((resolve) => {
            AuthService.kvStore?.get(AuthService.SESSION_KEY, (error: BusinessError, value: string | number | boolean | Uint8Array) => {
                if (error || typeof value !== 'string')
                    resolve(undefined);
                else
                    resolve(value);
            });
        });
        if (!stored)
            return undefined;
        let previous: AuthSession;
        try {
            previous = JSON.parse(stored) as AuthSession;
        }
        catch (_) {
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
        }
        catch (error) {
            const detail = error instanceof Error ? error.message : String(error);
            if (/refresh token|invalid grant|session not found/i.test(detail)) {
                await AuthService.clearSession();
                return undefined;
            }
            throw new Error(detail);
        }
    }
    static setSessionExpiredHandler(handler: () => void): void {
        AuthService.sessionExpiredHandler = handler;
    }
    static async getValidSession(): Promise<AuthSession> {
        const current = AuthService.session;
        if (current && current.expiresAt > Date.now() + 60000)
            return current;
        const restored = await AuthService.restoreSession();
        if (!restored) {
            AuthService.sessionExpiredHandler?.();
            throw new Error('登录状态已失效，请重新登录。');
        }
        return restored;
    }
    static async signOut(): Promise<void> {
        const current = AuthService.session || await AuthService.restoreSession();
        if (current) {
            try {
                await AuthService.send('/auth/v1/logout', undefined, current.accessToken);
            }
            finally {
                await AuthService.clearSession();
            }
        }
        else {
            await AuthService.clearSession();
        }
    }
    static getCurrentUser(): AuthUser | undefined {
        return AuthService.session?.user;
    }
}
