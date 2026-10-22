import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:edunexus_mobile/core/network/api_client.dart';
import '../models/user_session.dart';

/// Authentication state model.
class AuthState {
  final bool isLoading;
  final UserSession? user;
  final String? errorMessage;

  const AuthState({
    this.isLoading = false,
    this.user,
    this.errorMessage,
  });

  bool get isAuthenticated => user != null;

  AuthState copyWith({
    bool? isLoading,
    UserSession? user,
    String? errorMessage,
  }) {
    return AuthState(
      isLoading: isLoading ?? this.isLoading,
      user: user ?? this.user,
      errorMessage: errorMessage,
    );
  }
}

/// Authentication StateNotifier managing user sessions and role transitions.
class AuthNotifier extends StateNotifier<AuthState> {
  final Ref _ref;

  AuthNotifier(this._ref)
      : super(
          // Default demo session for immediate verification of role navigation shell
          const AuthState(
            user: UserSession(
              id: 'usr-teacher-001',
              email: 'alemu.k@edunexus.et',
              fullName: 'Alemu Kebede',
              fullNameAm: 'አለሙ ከበደ',
              role: MobileRole.teacher,
              schoolId: 'school-addis-01',
              schoolName: 'Menelik II Secondary School',
            ),
          ),
        );

  /// Allows dynamically switching active role in development/testing mode
  /// to demonstrate the unified navigation shell (Student, Parent, Teacher).
  void switchRole(MobileRole newRole) {
    if (state.user == null) return;

    final String name;
    final String nameAm;
    final String email;

    switch (newRole) {
      case MobileRole.teacher:
        name = 'Alemu Kebede';
        nameAm = 'አለሙ ከበደ';
        email = 'alemu.k@edunexus.et';
        break;
      case MobileRole.parent:
        name = 'Tirunesh Dibaba';
        nameAm = 'ጥሩነሽ ዲባባ';
        email = 'tirunesh.d@edunexus.et';
        break;
      case MobileRole.student:
        name = 'Yohannes Alemu';
        nameAm = 'ዮሐንስ አለሙ';
        email = 'yohannes.a@student.edunexus.et';
        break;
    }

    state = state.copyWith(
      user: UserSession(
        id: 'usr-${newRole.key.toLowerCase()}-001',
        email: email,
        fullName: name,
        fullNameAm: nameAm,
        role: newRole,
        schoolId: state.user!.schoolId,
        schoolName: state.user!.schoolName,
      ),
    );
  }

  /// Logs out the user and clears tokens.
  Future<void> logout() async {
    state = const AuthState(isLoading: true);
    final tokenStorage = _ref.read(tokenStorageProvider);
    await tokenStorage.clearTokens();
    state = const AuthState(user: null);
  }
}

/// Auth provider accessible across application
final authProvider = StateNotifierProvider<AuthNotifier, AuthState>((ref) {
  return AuthNotifier(ref);
});

/// Current user role provider shortcut
final currentUserRoleProvider = Provider<MobileRole?>((ref) {
  return ref.watch(authProvider).user?.role;
});
