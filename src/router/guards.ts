import type { NavigationGuardNext, RouteLocationNormalized } from 'vue-router';
import { initAuthListener, useAuth } from '@/composables/useAuth';
import { bypassAuth } from '@/firebase/app';
import type { UserRole } from '@/types/auth';

const authRoutes = new Set(['/auth/login', '/auth/register-school', '/auth/forgot-password']);

function getDashboardPath(role?: UserRole): string {
  if (role === 'super_admin') return '/super-admin/dashboard';
  if (role === 'school_admin') return '/admin/dashboard';
  if (role === 'accountant') return '/accountant/dashboard';
  if (role === 'teacher') return '/teacher/dashboard';
  if (role === 'parent') return '/parent/dashboard';
  if (role === 'student') return '/student/dashboard';
  return '/unauthorized';
}

export async function authGuard(
  to: RouteLocationNormalized,
  _from: RouteLocationNormalized,
  next: NavigationGuardNext
) {
  const { session, setPreviewRole } = useAuth();
  const requiresAuth = to.meta.requiresAuth !== false;
  const isAuthRoute = authRoutes.has(to.path);

  if (!requiresAuth) {
    if (isAuthRoute && session.value) {
      next(getDashboardPath(session.value.role));
      return;
    }

    void initAuthListener();
    next();
    return;
  }

  await initAuthListener();

  if (!session.value) {
    next({ path: '/auth/login', query: { redirect: to.fullPath } });
    return;
  }

  if (session.value.status === 'disabled') {
    next('/unauthorized');
    return;
  }

  if (session.value.status === 'pending' && to.path !== '/pending-approval') {
    next('/pending-approval');
    return;
  }

  const roles = to.meta.roles as UserRole[] | undefined;
  if (bypassAuth && roles?.length && session.value && !roles.includes(session.value.role)) {
    setPreviewRole(roles[0]);
  }

  if (roles && !roles.includes(session.value.role)) {
    next('/unauthorized');
    return;
  }

  next();
}
