import 'package:dio/dio.dart';

/// Callback or service interface to retrieve and persist tokens securely.
abstract class TokenStorage {
  Future<String?> getAccessToken();
  Future<String?> getRefreshToken();
  Future<void> saveTokens({
    required String accessToken,
    required String refreshToken,
  });
  Future<void> clearTokens();
}

/// Dio Interceptor handling JWT injection and automated refresh token rotation.
///
/// Uses [QueuedInterceptor] to serialize token renewal requests, preventing
/// duplicate refresh calls when multiple requests fail with 401 concurrently.
class AuthInterceptor extends QueuedInterceptor {
  final Dio dio;
  final TokenStorage tokenStorage;
  final String refreshEndpoint;
  final void Function()? onSessionExpired;

  AuthInterceptor({
    required this.dio,
    required this.tokenStorage,
    this.refreshEndpoint = '/api/v1/auth/refresh',
    this.onSessionExpired,
  });

  @override
  Future<void> onRequest(
    RequestOptions options,
    RequestInterceptorHandler handler,
  ) async {
    // Exclude auth endpoints from requiring bearer token
    final bool isAuthEndpoint = options.path.contains('/auth/login') ||
        options.path.contains('/auth/refresh') ||
        options.path.contains('/auth/forgot-password');

    if (!isAuthEndpoint) {
      final String? token = await tokenStorage.getAccessToken();
      if (token != null && token.isNotEmpty) {
        options.headers['Authorization'] = 'Bearer $token';
      }
    }

    return handler.next(options);
  }

  @override
  Future<void> onError(
    DioException err,
    ErrorInterceptorHandler handler,
  ) async {
    // Check if error is 401 Unauthorized and not already retried
    if (err.response?.statusCode == 401 &&
        err.requestOptions.extra['isRetry'] != true) {
      final String? refreshToken = await tokenStorage.getRefreshToken();

      if (refreshToken != null && refreshToken.isNotEmpty) {
        try {
          // Perform refresh token request directly using a clean Dio instance
          final Dio refreshDio = Dio(
            BaseOptions(
              baseUrl: dio.options.baseUrl,
              connectTimeout: dio.options.connectTimeout,
              receiveTimeout: dio.options.receiveTimeout,
            ),
          );

          final Response<dynamic> response = await refreshDio.post(
            refreshEndpoint,
            data: <String, dynamic>{
              'refreshToken': refreshToken,
            },
          );

          if (response.statusCode == 200 || response.statusCode == 201) {
            final Map<String, dynamic> data =
                response.data as Map<String, dynamic>;
            final String newAccessToken = data['accessToken'] as String;
            final String newRefreshToken =
                (data['refreshToken'] ?? refreshToken) as String;

            // Persist rotated tokens
            await tokenStorage.saveTokens(
              accessToken: newAccessToken,
              refreshToken: newRefreshToken,
            );

            // Retry original request with newly acquired access token
            final RequestOptions originalOptions = err.requestOptions;
            originalOptions.headers['Authorization'] = 'Bearer $newAccessToken';
            originalOptions.extra['isRetry'] = true;

            final Response<dynamic> retryResponse =
                await dio.fetch(originalOptions);
            return handler.resolve(retryResponse);
          }
        } catch (e) {
          // Refresh failed, token is invalid or expired
          await tokenStorage.clearTokens();
          onSessionExpired?.call();
          return handler.reject(err);
        }
      } else {
        await tokenStorage.clearTokens();
        onSessionExpired?.call();
      }
    }

    return handler.next(err);
  }
}
