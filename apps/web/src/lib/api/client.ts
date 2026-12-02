/**
 * EduNexus Ethiopia — Typed API Client
 *
 * Handles:
 * - Bearer token injection from localStorage and browser cookies
 * - Standard envelope resolution: { success, data, error, meta }
 * - Mutex-guarded 401 Unauthorized handling with JWT refresh token rotation
 * - Automatic redirect to /login on session expiry
 */

export interface ApiEnvelope<T = any> {
  success: boolean;
  data: T | null;
  error: {
    code: string;
    message: string;
    details?: any;
  } | null;
  meta: {
    requestId?: string;
    timestamp?: string;
    page?: number;
    limit?: number;
    total?: number;
    totalPages?: number;
    [key: string]: any;
  };
}

export interface ApiClientOptions extends Omit<RequestInit, 'body'> {
  params?: Record<string, string | number | boolean | undefined | null>;
  skipAuth?: boolean;
  timeout?: number;
  body?: any;
}

export class ApiClientError extends Error {
  public readonly statusCode: number;
  public readonly code: string;
  public readonly details?: any;
  public readonly meta?: Record<string, any>;

  constructor(
    message: string,
    statusCode: number,
    code: string = 'API_ERROR',
    details?: any,
    meta?: Record<string, any>
  ) {
    super(message);
    this.name = 'ApiClientError';
    this.statusCode = statusCode;
    this.code = code;
    this.details = details;
    this.meta = meta;
  }
}

export const AUTH_STORAGE_KEYS = {
  ACCESS_TOKEN: 'edunexus_access_token',
  REFRESH_TOKEN: 'edunexus_refresh_token',
  USER_INFO: 'edunexus_user_info',
} as const;

/**
 * Get cookie by name in browser runtime
 */
function getCookie(name: string): string | null {
  if (typeof document === 'undefined') return null;
  const match = document.cookie.match(new RegExp('(^|;\\s*)(' + name + ')=([^;]*)'));
  return match ? decodeURIComponent(match[3]) : null;
}

/**
 * Set cookie in browser runtime
 */
function setCookie(name: string, value: string, days = 7): void {
  if (typeof document === 'undefined') return;
  const expires = new Date(Date.now() + days * 864e5).toUTCString();
  const secure = typeof window !== 'undefined' && window.location.protocol === 'https:' ? '; Secure' : '';
  document.cookie = `${name}=${encodeURIComponent(value)}; expires=${expires}; path=/; SameSite=Lax${secure}`;
}

/**
 * Remove cookie in browser runtime
 */
function deleteCookie(name: string): void {
  if (typeof document === 'undefined') return;
  document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; SameSite=Lax`;
}

/**
 * Access token retrieval (localStorage first, cookie fallback)
 */
export function getAccessToken(): string | null {
  if (typeof window !== 'undefined') {
    const fromStorage = localStorage.getItem(AUTH_STORAGE_KEYS.ACCESS_TOKEN);
    if (fromStorage) return fromStorage;
  }
  return getCookie(AUTH_STORAGE_KEYS.ACCESS_TOKEN);
}

/**
 * Refresh token retrieval (localStorage first, cookie fallback)
 */
export function getRefreshToken(): string | null {
  if (typeof window !== 'undefined') {
    const fromStorage = localStorage.getItem(AUTH_STORAGE_KEYS.REFRESH_TOKEN);
    if (fromStorage) return fromStorage;
  }
  return getCookie(AUTH_STORAGE_KEYS.REFRESH_TOKEN);
}

/**
 * Persist tokens in localStorage and cookies
 */
export function setAuthTokens(tokens: { accessToken: string; refreshToken?: string }): void {
  if (typeof window !== 'undefined') {
    localStorage.setItem(AUTH_STORAGE_KEYS.ACCESS_TOKEN, tokens.accessToken);
    if (tokens.refreshToken) {
      localStorage.setItem(AUTH_STORAGE_KEYS.REFRESH_TOKEN, tokens.refreshToken);
    }
  }
  setCookie(AUTH_STORAGE_KEYS.ACCESS_TOKEN, tokens.accessToken);
  if (tokens.refreshToken) {
    setCookie(AUTH_STORAGE_KEYS.REFRESH_TOKEN, tokens.refreshToken);
  }
}

/**
 * Purge tokens and authentication state
 */
export function clearAuthTokens(): void {
  if (typeof window !== 'undefined') {
    localStorage.removeItem(AUTH_STORAGE_KEYS.ACCESS_TOKEN);
    localStorage.removeItem(AUTH_STORAGE_KEYS.REFRESH_TOKEN);
    localStorage.removeItem(AUTH_STORAGE_KEYS.USER_INFO);
    localStorage.removeItem('edunexus_current_role');
  }
  deleteCookie(AUTH_STORAGE_KEYS.ACCESS_TOKEN);
  deleteCookie(AUTH_STORAGE_KEYS.REFRESH_TOKEN);
  deleteCookie(AUTH_STORAGE_KEYS.USER_INFO);
  deleteCookie('edunexus_session');
}

// Token refresh mutex
let activeRefreshPromise: Promise<string | null> | null = null;

/**
 * Requests a new access token using the stored refresh token.
 * Prevents race conditions with multiple 401s by returning the same promise.
 */
async function refreshAccessToken(apiBaseUrl: string): Promise<string | null> {
  if (activeRefreshPromise) {
    return activeRefreshPromise;
  }

  activeRefreshPromise = (async () => {
    try {
      const refreshToken = getRefreshToken();
      if (!refreshToken) {
        clearAuthTokens();
        return null;
      }

      const refreshUrl = `${apiBaseUrl}/auth/refresh`;
      const response = await fetch(refreshUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({ refreshToken }),
      });

      if (!response.ok) {
        clearAuthTokens();
        return null;
      }

      const result = await response.json();
      // Handle standard envelope or raw response
      const payload = result.data || result;
      const newAccessToken = payload.accessToken;
      const newRefreshToken = payload.refreshToken || refreshToken;

      if (newAccessToken) {
        setAuthTokens({
          accessToken: newAccessToken,
          refreshToken: newRefreshToken,
        });
        return newAccessToken;
      }

      clearAuthTokens();
      return null;
    } catch {
      clearAuthTokens();
      return null;
    } finally {
      activeRefreshPromise = null;
    }
  })();

  return activeRefreshPromise;
}

/**
 * Main API client class
 */
export class ApiClient {
  private readonly explicitBaseUrl?: string;

  constructor(baseUrl?: string) {
    this.explicitBaseUrl = baseUrl;
  }

  private getBaseUrl(): string {
    if (this.explicitBaseUrl) {
      return this.explicitBaseUrl;
    }
    if (typeof window === 'undefined' && typeof process !== 'undefined') {
      const boundApiUrl = process.env.API_URL || process.env.API_BASE_URL;
      if (boundApiUrl) {
        return `${boundApiUrl.replace(/\/+$/, '')}/api/v1`;
      }
    }
    return (typeof process !== 'undefined' && process.env.NEXT_PUBLIC_API_URL) || '/api/v1';
  }

  private buildUrl(
    endpoint: string,
    params?: Record<string, string | number | boolean | undefined | null>
  ): string {
    const isAbsolute = endpoint.startsWith('http://') || endpoint.startsWith('https://');
    let urlString = isAbsolute
      ? endpoint
      : `${this.getBaseUrl().replace(/\/+$/, '')}/${endpoint.replace(/^\/+/, '')}`;

    if (params) {
      const searchParams = new URLSearchParams();
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== '') {
          searchParams.append(key, String(value));
        }
      });
      const queryString = searchParams.toString();
      if (queryString) {
        urlString += (urlString.includes('?') ? '&' : '?') + queryString;
      }
    }

    return urlString;
  }

  /**
   * Executes an HTTP request with Bearer authorization, 401 refresh retry, and error normalization.
   */
  public async request<T = any>(
    endpoint: string,
    options: ApiClientOptions = {}
  ): Promise<ApiEnvelope<T>> {
    const { params, skipAuth = false, timeout = 30000, body, headers = {}, ...customConfig } = options;

    const url = this.buildUrl(endpoint, params);
    const requestHeaders: Record<string, string> = {
      Accept: 'application/json',
      ...((headers as Record<string, string>) || {}),
    };

    const isFormData = typeof FormData !== 'undefined' && body instanceof FormData;
    if (!isFormData && body !== undefined && !requestHeaders['Content-Type']) {
      requestHeaders['Content-Type'] = 'application/json';
    }

    // Attach Bearer token if not skipped
    if (!skipAuth) {
      const token = getAccessToken();
      if (token) {
        requestHeaders['Authorization'] = `Bearer ${token}`;
      }
    }

    const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timeoutId = controller ? setTimeout(() => controller.abort(), timeout) : null;

    const requestBody =
      body !== undefined && !isFormData && typeof body !== 'string'
        ? JSON.stringify(body)
        : body;

    let response: Response;
    try {
      response = await fetch(url, {
        ...customConfig,
        headers: requestHeaders,
        body: requestBody,
        signal: controller?.signal,
      });
    } catch (networkError: any) {
      if (timeoutId) clearTimeout(timeoutId);
      if (networkError.name === 'AbortError') {
        throw new ApiClientError('Request timed out after ' + timeout + 'ms', 408, 'REQUEST_TIMEOUT');
      }
      throw new ApiClientError(
        networkError.message || 'Network error encountered connecting to server',
        0,
        'NETWORK_ERROR'
      );
    } finally {
      if (timeoutId) clearTimeout(timeoutId);
    }

    // 401 Unauthorized handling with token refresh
    const isAuthEndpoint =
      endpoint.includes('/auth/login') ||
      endpoint.includes('/auth/refresh') ||
      endpoint.includes('/auth/logout');

    if (response.status === 401 && !skipAuth && !isAuthEndpoint) {
      const newToken = await refreshAccessToken(this.getBaseUrl());
      if (newToken) {
        // Retry original request once with fresh token
        const retryHeaders = {
          ...requestHeaders,
          Authorization: `Bearer ${newToken}`,
        };

        const retryResponse = await fetch(url, {
          ...customConfig,
          headers: retryHeaders,
          body: requestBody,
        });

        return this.parseResponse<T>(retryResponse);
      } else {
        // Token refresh failed, force redirect to login
        if (typeof window !== 'undefined' && window.location.pathname !== '/login') {
          window.location.href = '/login?expired=1';
        }
      }
    }

    return this.parseResponse<T>(response);
  }

  private async parseResponse<T>(response: Response): Promise<ApiEnvelope<T>> {
    let responseData: any;
    const contentType = response.headers.get('content-type') || '';

    try {
      if (contentType.includes('application/json')) {
        responseData = await response.json();
      } else {
        responseData = await response.text();
      }
    } catch {
      responseData = null;
    }

    // Handle HTTP error responses
    if (!response.ok) {
      const errorCode = responseData?.error?.code || `HTTP_${response.status}`;
      const errorMessage =
        responseData?.error?.message ||
        (typeof responseData === 'string' ? responseData : response.statusText) ||
        'An unexpected server error occurred';
      const errorDetails = responseData?.error?.details || null;
      const meta = responseData?.meta || {};

      throw new ApiClientError(
        errorMessage,
        response.status,
        errorCode,
        errorDetails,
        meta
      );
    }

    // If already in standard envelope format
    if (
      responseData &&
      typeof responseData === 'object' &&
      'success' in responseData &&
      'data' in responseData
    ) {
      return responseData as ApiEnvelope<T>;
    }

    // Normalize unwrapped response into envelope
    return {
      success: true,
      data: responseData as T,
      error: null,
      meta: {
        timestamp: new Date().toISOString(),
      },
    };
  }

  public get<T = any>(endpoint: string, options?: ApiClientOptions): Promise<ApiEnvelope<T>> {
    return this.request<T>(endpoint, { ...options, method: 'GET' });
  }

  public post<T = any>(endpoint: string, body?: any, options?: ApiClientOptions): Promise<ApiEnvelope<T>> {
    return this.request<T>(endpoint, { ...options, method: 'POST', body });
  }

  public put<T = any>(endpoint: string, body?: any, options?: ApiClientOptions): Promise<ApiEnvelope<T>> {
    return this.request<T>(endpoint, { ...options, method: 'PUT', body });
  }

  public patch<T = any>(endpoint: string, body?: any, options?: ApiClientOptions): Promise<ApiEnvelope<T>> {
    return this.request<T>(endpoint, { ...options, method: 'PATCH', body });
  }

  public delete<T = any>(endpoint: string, options?: ApiClientOptions): Promise<ApiEnvelope<T>> {
    return this.request<T>(endpoint, { ...options, method: 'DELETE' });
  }
}

export const apiClient = new ApiClient();
export default apiClient;
