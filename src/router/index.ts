import { createRouter, createWebHistory } from '@ionic/vue-router';
import { authGuard } from './guards';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: () => import('@/pages/PublicHomePage.vue'),
      meta: { requiresAuth: false }
    },
    {
      path: '/auth/login',
      component: () => import('@/pages/auth/LoginPage.vue'),
      meta: { requiresAuth: false }
    },
    {
      path: '/auth/register-school',
      component: () => import('@/pages/auth/RegisterSchoolPage.vue'),
      meta: { requiresAuth: false }
    },
    {
      path: '/auth/forgot-password',
      component: () => import('@/pages/auth/ForgotPasswordPage.vue'),
      meta: { requiresAuth: false }
    },
    {
      path: '/pending-approval',
      component: () => import('@/pages/PendingApprovalPage.vue')
    },
    {
      path: '/unauthorized',
      component: () => import('@/pages/UnauthorizedPage.vue')
    },
    {
      path: '/super-admin',
      component: () => import('@/layouts/DashboardLayout.vue'),
      meta: { roles: ['super_admin'] },
      children: [
        {
          path: '',
          redirect: '/super-admin/dashboard'
        },
        {
          path: 'dashboard',
          component: () => import('@/pages/super-admin/SuperAdminDashboard.vue')
        },
        {
          path: 'schools',
          component: () => import('@/pages/super-admin/SchoolsPage.vue')
        }
      ]
    },
    {
      path: '/admin',
      component: () => import('@/layouts/DashboardLayout.vue'),
      meta: { roles: ['school_admin'] },
      children: [
        {
          path: '',
          redirect: '/admin/dashboard'
        },
        {
          path: 'dashboard',
          component: () => import('@/pages/admin/AdminDashboard.vue')
        },
        {
          path: 'students',
          component: () => import('@/pages/admin/StudentsPage.vue')
        },
        {
          path: 'teachers',
          component: () => import('@/pages/admin/TeachersPage.vue')
        },
        {
          path: 'parents',
          component: () => import('@/pages/admin/ParentsPage.vue')
        },
        {
          path: 'id-cards',
          component: () => import('@/pages/admin/IdCardsPage.vue')
        },
        {
          path: 'classes',
          component: () => import('@/pages/admin/ClassesPage.vue')
        },
        {
          path: 'subjects',
          component: () => import('@/pages/admin/SubjectsPage.vue')
        },
        {
          path: 'attendance',
          component: () => import('@/pages/admin/AttendancePage.vue')
        },
        {
          path: 'fees',
          component: () => import('@/pages/admin/FeesPage.vue')
        },
        {
          path: 'exams',
          component: () => import('@/pages/admin/ExamsPage.vue')
        },
        {
          path: 'results-entry',
          component: () => import('@/pages/admin/ResultsPage.vue')
        },
        {
          path: 'results',
          redirect: '/admin/results-entry'
        },
        {
          path: 'report-cards',
          component: () => import('@/pages/admin/ReportCardsPage.vue')
        },
        {
          path: 'notifications',
          component: () => import('@/pages/admin/NotificationsPage.vue')
        },
        {
          path: 'audit-logs',
          component: () => import('@/pages/admin/AuditLogsPage.vue')
        },
        {
          path: 'analytics',
          component: () => import('@/pages/admin/AnalyticsPage.vue')
        },
        {
          path: 'settings',
          component: () => import('@/pages/admin/SettingsPage.vue')
        }
      ]
    },
    {
      path: '/teacher',
      component: () => import('@/layouts/DashboardLayout.vue'),
      meta: { roles: ['teacher'] },
      children: [
        {
          path: '',
          redirect: '/teacher/dashboard'
        },
        {
          path: 'dashboard',
          component: () => import('@/pages/teacher/TeacherDashboard.vue')
        },
        {
          path: 'classes',
          component: () => import('@/pages/teacher/TeacherClassesPage.vue')
        },
        {
          path: 'attendance',
          component: () => import('@/pages/admin/AttendancePage.vue')
        },
        {
          path: 'results',
          component: () => import('@/pages/admin/ResultsPage.vue')
        }
      ]
    },
    {
      path: '/parent',
      component: () => import('@/layouts/DashboardLayout.vue'),
      meta: { roles: ['parent'] },
      children: [
        {
          path: '',
          redirect: '/parent/dashboard'
        },
        {
          path: 'dashboard',
          component: () => import('@/pages/parent/ParentDashboard.vue')
        },
        {
          path: 'children',
          component: () => import('@/pages/parent/ChildrenPage.vue')
        },
        {
          path: 'fees',
          component: () => import('@/pages/parent/ParentFeesPage.vue')
        },
        {
          path: 'results',
          component: () => import('@/pages/parent/ParentResultsPage.vue')
        }
      ]
    },
    {
      path: '/student',
      component: () => import('@/layouts/DashboardLayout.vue'),
      meta: { roles: ['student'] },
      children: [
        {
          path: '',
          redirect: '/student/dashboard'
        },
        {
          path: 'dashboard',
          component: () => import('@/pages/student/StudentDashboard.vue')
        },
        {
          path: 'attendance',
          component: () => import('@/pages/student/StudentAttendancePage.vue')
        },
        {
          path: 'results',
          component: () => import('@/pages/student/StudentResultsPage.vue')
        }
      ]
    },
    {
      path: '/accountant',
      component: () => import('@/layouts/DashboardLayout.vue'),
      meta: { roles: ['accountant'] },
      children: [
        {
          path: '',
          redirect: '/accountant/dashboard'
        },
        {
          path: 'dashboard',
          component: () => import('@/pages/accountant/AccountantDashboard.vue')
        },
        {
          path: 'fees',
          component: () => import('@/pages/admin/FeesPage.vue')
        }
      ]
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: '/',
      meta: { requiresAuth: false }
    }
  ]
});

router.beforeEach(authGuard);

export default router;
