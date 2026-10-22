import 'package:flutter/material.dart';

/// Design tokens and Material 3 theme configurations for EduNexus Ethiopia.
/// Includes native support for Ge'ez Fidel typography (Noto Sans Ethiopic).
class AppTheme {
  // Brand color palette
  static const Color primaryGreen = Color(0xFF1B5E20); // Deep Forest Green
  static const Color secondaryNavy = Color(0xFF0D47A1); // Academic Navy Blue
  static const Color accentGold = Color(0xFFF9A825); // Ethiopian Sunlight Gold
  static const Color surfaceLight = Color(0xFFF8F9FA);
  static const Color surfaceDark = Color(0xFF121212);
  static const Color errorRed = Color(0xFFD32F2F);

  // Status Colors for Attendance & Grades
  static const Color statusPresent = Color(0xFF2E7D32);
  static const Color statusAbsent = Color(0xFFC62828);
  static const Color statusLate = Color(0xFFEF6C00);
  static const Color statusExcused = Color(0xFF0277BD);

  /// Primary font families
  static const String fontEthiopic = 'NotoSansEthiopic';

  /// Light theme
  static ThemeData get lightTheme {
    return ThemeData(
      useMaterial3: true,
      colorScheme: ColorScheme.fromSeed(
        seedColor: primaryGreen,
        primary: primaryGreen,
        secondary: secondaryNavy,
        tertiary: accentGold,
        error: errorRed,
        surface: surfaceLight,
        brightness: Brightness.light,
      ),
      fontFamily: fontEthiopic,
      fontFamilyFallback: const ['Roboto', 'sans-serif'],
      appBarTheme: const AppBarTheme(
        centerTitle: false,
        elevation: 0,
        backgroundColor: primaryGreen,
        foregroundColor: Colors.white,
        titleTextStyle: TextStyle(
          fontFamily: fontEthiopic,
          fontSize: 18,
          fontWeight: FontWeight.w600,
          color: Colors.white,
        ),
      ),
      cardTheme: CardThemeData(
        elevation: 1,
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(12),
        ),
        clipBehavior: Clip.antiAlias,
      ),
      navigationBarTheme: NavigationBarThemeData(
        indicatorColor: primaryGreen.withOpacity(0.15),
        labelTextStyle: WidgetStateProperty.resolveWith((states) {
          if (states.contains(WidgetState.selected)) {
            return const TextStyle(
              fontFamily: fontEthiopic,
              fontSize: 12,
              fontWeight: FontWeight.bold,
              color: primaryGreen,
            );
          }
          return const TextStyle(
            fontFamily: fontEthiopic,
            fontSize: 12,
            color: Colors.black54,
          );
        }),
      ),
    );
  }

  /// Dark theme
  static ThemeData get darkTheme {
    return ThemeData(
      useMaterial3: true,
      colorScheme: ColorScheme.fromSeed(
        seedColor: primaryGreen,
        primary: const Color(0xFF81C784),
        secondary: const Color(0xFF90CAF9),
        tertiary: accentGold,
        error: const Color(0xFFEF9A9A),
        surface: surfaceDark,
        brightness: Brightness.dark,
      ),
      fontFamily: fontEthiopic,
      fontFamilyFallback: const ['Roboto', 'sans-serif'],
      appBarTheme: const AppBarTheme(
        centerTitle: false,
        elevation: 0,
        backgroundColor: Color(0xFF1E1E1E),
        foregroundColor: Colors.white,
        titleTextStyle: TextStyle(
          fontFamily: fontEthiopic,
          fontSize: 18,
          fontWeight: FontWeight.w600,
          color: Colors.white,
        ),
      ),
      cardTheme: CardThemeData(
        elevation: 1,
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(12),
        ),
        clipBehavior: Clip.antiAlias,
      ),
    );
  }
}
