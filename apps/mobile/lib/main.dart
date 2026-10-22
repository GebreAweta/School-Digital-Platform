import 'package:flutter/material.dart';
import 'package:flutter_localizations/flutter_localizations.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'core/calendar/ethiopian_calendar.dart';
import 'core/database/database_provider.dart';
import 'core/theme/app_theme.dart';
import 'features/attendance/providers/attendance_provider.dart';
import 'features/auth/models/user_session.dart';
import 'features/auth/providers/auth_provider.dart';
import 'features/dashboard/presentation/parent_dashboard.dart';
import 'features/dashboard/presentation/student_dashboard.dart';
import 'features/dashboard/presentation/teacher_dashboard.dart';
import 'features/fees/presentation/fees_view.dart';
import 'features/grades/presentation/grades_view.dart';

void main() {
  WidgetsFlutterBinding.ensureInitialized();
  runApp(const ProviderScope(child: EduNexusApp()));
}

/// Root Application Widget for EduNexus Ethiopia Mobile.
class EduNexusApp extends StatelessWidget {
  const EduNexusApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'EduNexus Ethiopia',
      debugShowCheckedModeBanner: false,
      theme: AppTheme.lightTheme,
      darkTheme: AppTheme.darkTheme,
      themeMode: ThemeMode.light,
      supportedLocales: const [
        Locale('am', 'ET'), // Amharic
        Locale('en', 'US'), // English
      ],
      localizationsDelegates: const [
        GlobalMaterialLocalizations.delegate,
        GlobalWidgetsLocalizations.delegate,
        GlobalCupertinoLocalizations.delegate,
      ],
      home: const RoleNavigationShell(),
    );
  }
}

/// Unified Role-Based Navigation Shell dynamically adapting tabs and actions
/// according to the authenticated actor's role (Teacher, Parent, Student).
class RoleNavigationShell extends ConsumerStatefulWidget {
  const RoleNavigationShell({super.key});

  @override
  ConsumerState<RoleNavigationShell> createState() => _RoleNavigationShellState();
}

class _RoleNavigationShellState extends ConsumerState<RoleNavigationShell> {
  int _currentIndex = 0;

  @override
  Widget build(BuildContext context) {
    final authState = ref.watch(authProvider);
    final user = authState.user;
    final role = user?.role ?? MobileRole.student;
    final ethNow = EthiopianDate.now();
    final pendingSync = ref.watch(pendingSyncCountProvider).valueOrNull ?? 0;

    // Build role-specific tab screens and navigation items
    final List<_RoleTab> tabs = _getTabsForRole(role);

    // Safeguard index bounds when switching roles dynamically
    if (_currentIndex >= tabs.length) {
      _currentIndex = 0;
    }

    return Scaffold(
      appBar: AppBar(
        title: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(
              user?.schoolName ?? 'EduNexus Ethiopia',
              style: const TextStyle(fontSize: 16, fontWeight: FontWeight.bold),
            ),
            Row(
              children: [
                const Icon(Icons.calendar_today, size: 12, color: AppTheme.accentGold),
                const SizedBox(width: 4),
                Text(
                  ethNow.format('am'),
                  style: const TextStyle(
                    fontSize: 12,
                    color: AppTheme.accentGold,
                    fontWeight: FontWeight.w600,
                  ),
                ),
              ],
            ),
          ],
        ),
        actions: [
          // Pending offline sync badge
          if (pendingSync > 0)
            Padding(
              padding: const EdgeInsets.only(right: 8.0),
              child: Center(
                child: Badge(
                  label: Text('$pendingSync'),
                  backgroundColor: Colors.amber.shade900,
                  child: IconButton(
                    icon: const Icon(Icons.cloud_queue, color: Colors.white),
                    tooltip: 'ያልተላኩ መዝገቦች ($pendingSync pending sync)',
                    onPressed: () {
                      ref.read(attendanceSyncProvider.notifier).syncPendingRecords();
                    },
                  ),
                ),
              ),
            ),

          // Role Switcher menu for rapid demonstration and validation
          PopupMenuButton<MobileRole>(
            tooltip: 'ሚና ቀይር (Switch Role)',
            icon: const Icon(Icons.supervised_user_circle),
            onSelected: (MobileRole newRole) {
              ref.read(authProvider.notifier).switchRole(newRole);
              setState(() => _currentIndex = 0);
            },
            itemBuilder: (context) => [
              _buildRoleMenuItem(MobileRole.teacher, role),
              _buildRoleMenuItem(MobileRole.parent, role),
              _buildRoleMenuItem(MobileRole.student, role),
            ],
          ),
        ],
      ),
      drawer: _buildAppDrawer(context, user, role),
      body: IndexedStack(
        index: _currentIndex,
        children: tabs.map((t) => t.view).toList(),
      ),
      bottomNavigationBar: NavigationBar(
        selectedIndex: _currentIndex,
        onDestinationSelected: (idx) => setState(() => _currentIndex = idx),
        destinations: tabs
            .map((t) => NavigationDestination(
                  icon: Icon(t.icon),
                  selectedIcon: Icon(t.selectedIcon),
                  label: t.labelAm,
                ))
            .toList(),
      ),
    );
  }

  PopupMenuItem<MobileRole> _buildRoleMenuItem(MobileRole targetRole, MobileRole activeRole) {
    final bool isSelected = targetRole == activeRole;
    return PopupMenuItem<MobileRole>(
      value: targetRole,
      child: Row(
        children: [
          Icon(
            isSelected ? Icons.check_circle : Icons.circle_outlined,
            color: isSelected ? AppTheme.primaryGreen : Colors.grey,
            size: 20,
          ),
          const SizedBox(width: 8),
          Text('${targetRole.labelAm} (${targetRole.labelEn})'),
        ],
      ),
    );
  }

  Drawer _buildAppDrawer(BuildContext context, UserSession? user, MobileRole role) {
    return Drawer(
      child: ListView(
        padding: EdgeInsets.zero,
        children: [
          UserAccountsDrawerHeader(
            decoration: const BoxDecoration(color: AppTheme.primaryGreen),
            currentAccountPicture: CircleAvatar(
              backgroundColor: Colors.white,
              child: Text(
                (user?.fullName.isNotEmpty ?? false) ? user!.fullName[0] : 'U',
                style: const TextStyle(
                  fontSize: 24,
                  fontWeight: FontWeight.bold,
                  color: AppTheme.primaryGreen,
                ),
              ),
            ),
            accountName: Text(
              user?.fullNameAm != null ? '${user!.fullNameAm} (${user.fullName})' : (user?.fullName ?? ''),
              style: const TextStyle(fontWeight: FontWeight.bold),
            ),
            accountEmail: Text('${user?.email ?? ''} • ${role.labelAm}'),
          ),
          ListTile(
            leading: const Icon(Icons.school),
            title: const Text('ትምህርት ቤት (School Tenant)'),
            subtitle: Text(user?.schoolName ?? 'EduNexus Secondary School'),
          ),
          ListTile(
            leading: const Icon(Icons.translate),
            title: const Text('ቋንቋ (Language)'),
            subtitle: const Text('አማርኛ / English'),
            trailing: const Icon(Icons.chevron_right),
            onTap: () {},
          ),
          ListTile(
            leading: const Icon(Icons.sync),
            title: const Text('መረጃ አመሳስል (Manual Data Sync)'),
            onTap: () {
              Navigator.pop(context);
              ref.read(attendanceSyncProvider.notifier).syncPendingRecords();
            },
          ),
          const Divider(),
          ListTile(
            leading: const Icon(Icons.logout, color: Colors.red),
            title: const Text('ውጣ (Sign Out)', style: TextStyle(color: Colors.red)),
            onTap: () {
              Navigator.pop(context);
              ref.read(authProvider.notifier).logout();
            },
          ),
        ],
      ),
    );
  }

  List<_RoleTab> _getTabsForRole(MobileRole role) {
    switch (role) {
      case MobileRole.teacher:
        return const [
          _RoleTab(
            labelAm: 'አቴንዳንስ',
            labelEn: 'Attendance',
            icon: Icons.checklist_outlined,
            selectedIcon: Icons.checklist,
            view: TeacherDashboard(),
          ),
          _RoleTab(
            labelAm: 'ውጤት መዝገብ',
            labelEn: 'Grades',
            icon: Icons.grade_outlined,
            selectedIcon: Icons.grade,
            view: GradesView(),
          ),
        ];

      case MobileRole.parent:
        return const [
          _RoleTab(
            labelAm: 'ክትትል',
            labelEn: 'Overview',
            icon: Icons.dashboard_outlined,
            selectedIcon: Icons.dashboard,
            view: ParentDashboard(),
          ),
          _RoleTab(
            labelAm: 'ውጤት',
            labelEn: 'Report Card',
            icon: Icons.assessment_outlined,
            selectedIcon: Icons.assessment,
            view: GradesView(),
          ),
          _RoleTab(
            labelAm: 'ክፍያ',
            labelEn: 'Fees',
            icon: Icons.payment_outlined,
            selectedIcon: Icons.payment,
            view: FeesView(),
          ),
        ];

      case MobileRole.student:
        return const [
          _RoleTab(
            labelAm: 'የእኔ ገጽ',
            labelEn: 'My Portal',
            icon: Icons.home_outlined,
            selectedIcon: Icons.home,
            view: StudentDashboard(),
          ),
          _RoleTab(
            labelAm: 'ውጤት',
            labelEn: 'Grades',
            icon: Icons.grade_outlined,
            selectedIcon: Icons.grade,
            view: GradesView(),
          ),
          _RoleTab(
            labelAm: 'ክፍያ',
            labelEn: 'Fees',
            icon: Icons.receipt_long_outlined,
            selectedIcon: Icons.receipt_long,
            view: FeesView(),
          ),
        ];
    }
  }
}

class _RoleTab {
  final String labelAm;
  final String labelEn;
  final IconData icon;
  final IconData selectedIcon;
  final Widget view;

  const _RoleTab({
    required this.labelAm,
    required this.labelEn,
    required this.icon,
    required this.selectedIcon,
    required this.view,
  });
}
