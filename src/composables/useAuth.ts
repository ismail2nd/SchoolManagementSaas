import { computed, readonly, ref } from 'vue';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { bypassAuth } from '@/firebase/app';
import { auth } from '@/firebase/auth';
import type { AuthSession, UserRole } from '@/types/auth';
import { getAuthSession } from '@/services/userService';
import { logout as logoutService } from '@/services/authService';

const firebaseUser = ref<User | null>(null);
const session = ref<AuthSession | null>(null);
const loading = ref(true);
const initialized = ref(false);
const authError = ref<string | null>(null);

const previewRoleStorageKey = 'schoolmanagement.previewRole';
const previewRoles: UserRole[] = ['super_admin', 'school_admin', 'accountant', 'teacher', 'parent', 'student'];

function isPreviewRole(role: string | null): role is UserRole {
  return Boolean(role && previewRoles.includes(role as UserRole));
}

function getStoredPreviewRole(): UserRole {
  if (typeof window === 'undefined') return 'school_admin';
  const storedRole = window.localStorage.getItem(previewRoleStorageKey);
  return isPreviewRole(storedRole) ? storedRole : 'school_admin';
}

function createBypassSession(role: UserRole = getStoredPreviewRole()): AuthSession {
  const readableRole = role.replaceAll('_', '-');

  return {
    uid: `dev-${readableRole}`,
    email: `${readableRole}@demo-school.test`,
    role,
    schoolId: role === 'super_admin' ? undefined : 'demo-school',
    status: 'active',
    fullName: role === 'super_admin' ? 'Platform Admin' : 'Ada Nwosu'
  };
}

let readyPromise: Promise<void> | null = null;

async function loadSession(user: User | null) {
  firebaseUser.value = user;
  authError.value = null;

  if (!user) {
    session.value = null;
    return;
  }

  try {
    session.value = await getAuthSession(user.uid);
  } catch (error) {
    session.value = null;
    authError.value = error instanceof Error ? error.message : 'Unable to load your account profile.';
  }
}

export function initAuthListener(): Promise<void> {
  if (readyPromise) return readyPromise;

  if (bypassAuth) {
    session.value = createBypassSession();
    loading.value = false;
    initialized.value = true;
    readyPromise = Promise.resolve();
    return readyPromise;
  }

  readyPromise = new Promise((resolve) => {
    onAuthStateChanged(auth, async (user) => {
      loading.value = true;
      await loadSession(user);
      loading.value = false;
      initialized.value = true;
      resolve();
    });
  });

  return readyPromise;
}

export async function refreshAuthSession(): Promise<void> {
  if (bypassAuth) {
    session.value = createBypassSession();
    loading.value = false;
    initialized.value = true;
    return;
  }

  loading.value = true;
  await loadSession(auth.currentUser);
  loading.value = false;
}

export function useAuth() {
  function setPreviewRole(role: UserRole) {
    if (!bypassAuth || !previewRoles.includes(role)) return;
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(previewRoleStorageKey, role);
    }
    session.value = createBypassSession(role);
  }

  async function logout() {
    if (bypassAuth) return;
    await logoutService();
  }

  return {
    firebaseUser: readonly(firebaseUser),
    session: readonly(session),
    loading: readonly(loading),
    initialized: readonly(initialized),
    authError: readonly(authError),
    isAuthenticated: computed(() => Boolean(session.value)),
    isSuperAdmin: computed(() => session.value?.role === 'super_admin'),
    setPreviewRole,
    logout,
    refresh: refreshAuthSession
  };
}
