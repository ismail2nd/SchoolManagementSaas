<template>
  <header class="sticky top-0 z-20 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl">
    <div class="flex min-h-16 items-center gap-3 px-4 lg:px-6">
      <div class="relative flex min-w-0 shrink-0 items-center gap-3 border-r border-slate-200/80 pr-4">
        <button
          class="flex min-w-0 items-center gap-3 rounded-xl p-1.5 text-left transition hover:bg-slate-50"
          type="button"
          @click="toggleSchoolMenu"
        >
          <div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#0b1729] to-[#1f3b5f] text-sm font-black text-white shadow-sm">
            C
          </div>
          <div class="min-w-0">
            <div class="flex items-center gap-2">
              <p class="truncate text-sm font-black text-ink">Crescent Heights Academy</p>
              <IonIcon :icon="chevronDownOutline" class="h-4 w-4 text-slate-400" />
            </div>
            <p class="truncate text-xs font-medium text-slate-500">2025/2026 - First Term</p>
          </div>
        </button>

        <div
          v-if="schoolMenuOpen"
          class="absolute left-0 top-14 z-40 w-80 rounded-2xl border border-slate-200 bg-white p-4 shadow-2xl shadow-slate-900/10"
        >
          <p class="text-xs font-black uppercase tracking-wide text-slate-400">Current school</p>
          <p class="mt-1 text-sm font-black text-ink">Crescent Heights Academy</p>
          <p class="mt-1 text-xs font-semibold text-slate-500">2025/2026 - First Term</p>
          <div class="mt-3 grid gap-2 text-xs font-semibold text-slate-600">
            <p>Status: <span class="text-palm">Active</span></p>
            <p>Tenant ID: demo-school</p>
          </div>
          <button
            class="mt-4 w-full rounded-xl bg-slate-50 px-3 py-2.5 text-left text-sm font-bold text-ink transition hover:bg-slate-100"
            type="button"
            @click="goToSettings"
          >
            Open school settings
          </button>
        </div>
      </div>

      <label class="hidden min-w-0 max-w-xl flex-1 items-center gap-2 rounded-xl border border-slate-200 bg-slate-50/80 px-3 py-2.5 shadow-inner shadow-white md:flex">
        <IonIcon :icon="searchOutline" class="h-4 w-4 text-slate-500" />
        <input
          ref="searchInput"
          v-model="searchQuery"
          class="min-w-0 flex-1 bg-transparent text-sm font-medium text-slate-700 outline-none placeholder:text-slate-500"
          placeholder="Search students, invoices, staff..."
        >
        <button
          class="rounded-md border border-slate-200 bg-white px-2 py-1 text-xs font-bold text-slate-400 shadow-sm hover:text-ink"
          type="button"
          @click="focusSearch"
        >
          Ctrl K
        </button>
      </label>

      <div class="ml-auto flex shrink-0 items-center gap-3">
        <div class="relative hidden md:block">
          <button
            class="inline-flex min-h-10 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 text-sm font-bold text-ink shadow-sm transition hover:bg-slate-50"
            type="button"
            @click="toggleRoleMenu"
          >
            <span class="h-1.5 w-1.5 rounded-full bg-gold" />
            Viewing as: {{ roleLabel }}
            <IonIcon :icon="chevronDownOutline" class="h-4 w-4 text-slate-500" />
          </button>

          <div
            v-if="roleMenuOpen"
            class="absolute right-0 top-12 z-40 w-64 rounded-2xl border border-slate-200 bg-white p-2 shadow-2xl shadow-slate-900/10"
          >
            <template v-if="bypassAuth">
              <p class="px-3 py-2 text-xs font-black text-slate-400">Preview role (demo)</p>
              <button
                v-for="role in roleOptions"
                :key="role.value"
                class="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                type="button"
                @click="selectPreviewRole(role.value)"
              >
                <span class="h-2 w-2 rounded-full" :class="role.value === session?.role ? 'bg-ink' : 'bg-transparent'" />
                {{ role.label }}
              </button>
            </template>

            <template v-else>
              <div class="px-3 py-2">
                <p class="text-xs font-black uppercase tracking-wide text-slate-400">Signed in as</p>
                <p class="mt-1 text-sm font-black text-ink">{{ roleLabel }}</p>
                <p class="mt-1 break-all text-xs font-semibold text-slate-500">{{ session?.email }}</p>
              </div>
              <div class="my-2 border-t border-slate-100" />
              <button
                class="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                type="button"
                @click="handleLogoutClick"
              >
                <IonIcon :icon="logOutOutline" class="h-4 w-4 text-slate-500" />
                Sign out
              </button>
            </template>
          </div>
        </div>

        <div class="relative">
          <button
            class="relative flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:bg-slate-50"
            type="button"
            @click="toggleNotifications"
          >
            <IonIcon :icon="notificationsOutline" class="h-5 w-5" />
            <span class="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-red-600 text-[10px] font-black text-white">
              3
            </span>
          </button>

          <div
            v-if="notificationsOpen"
            class="absolute right-0 top-12 z-40 w-80 rounded-2xl border border-slate-200 bg-white p-3 shadow-2xl shadow-slate-900/10"
          >
            <div class="flex items-center justify-between">
              <p class="text-sm font-black text-ink">Notifications</p>
              <button class="text-xs font-bold text-palm" type="button" @click="goToNotifications">View all</button>
            </div>
            <div class="mt-3 space-y-2">
              <button
                v-for="item in notificationItems"
                :key="item.title"
                class="w-full rounded-xl border border-slate-100 p-3 text-left transition hover:bg-slate-50"
                type="button"
                @click="goToNotifications"
              >
                <p class="text-sm font-bold text-ink">{{ item.title }}</p>
                <p class="mt-1 text-xs text-slate-500">{{ item.body }}</p>
              </button>
            </div>
          </div>
        </div>

        <div class="relative hidden sm:block">
          <button class="flex items-center gap-2 rounded-xl p-1.5 transition hover:bg-slate-50" type="button" @click="toggleProfileMenu">
            <div class="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-palm to-emerald-600 text-xs font-black uppercase text-white shadow-sm">
              {{ initials }}
            </div>
            <div class="max-w-36 text-left">
              <p class="truncate text-sm font-bold text-ink">{{ session?.fullName || 'Ada Nwosu' }}</p>
              <p class="truncate text-xs text-slate-500">{{ roleLabel }}</p>
            </div>
            <IonIcon :icon="chevronDownOutline" class="h-4 w-4 text-slate-500" />
          </button>

          <div
            v-if="profileMenuOpen"
            class="absolute right-0 top-12 z-40 w-64 rounded-2xl border border-slate-200 bg-white p-2 shadow-2xl shadow-slate-900/10"
          >
            <div class="px-3 py-2">
              <p class="text-sm font-black text-ink">{{ session?.fullName || 'User' }}</p>
              <p class="mt-1 break-all text-xs font-semibold text-slate-500">{{ session?.email }}</p>
            </div>
            <div class="my-2 border-t border-slate-100" />
            <button class="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm font-semibold text-slate-700 transition hover:bg-slate-50" type="button" @click="goToSettings">
              <IonIcon :icon="settingsOutline" class="h-4 w-4 text-slate-500" />
              Settings
            </button>
            <button class="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm font-semibold text-slate-700 transition hover:bg-slate-50" type="button" @click="handleLogoutClick">
              <IonIcon :icon="logOutOutline" class="h-4 w-4 text-slate-500" />
              Sign out
            </button>
          </div>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import { IonIcon } from '@ionic/vue';
import { chevronDownOutline, logOutOutline, notificationsOutline, searchOutline, settingsOutline } from 'ionicons/icons';
import { useAuth } from '@/composables/useAuth';
import { bypassAuth } from '@/firebase/app';
import type { AuthSession, UserRole } from '@/types/auth';

const props = defineProps<{
  title: string;
  session: AuthSession | null;
}>();

const emit = defineEmits<{
  logout: [];
}>();

const router = useRouter();
const { setPreviewRole } = useAuth();
const roleMenuOpen = ref(false);
const schoolMenuOpen = ref(false);
const notificationsOpen = ref(false);
const profileMenuOpen = ref(false);
const searchQuery = ref('');
const searchInput = ref<HTMLInputElement | null>(null);

const notificationItems = [
  {
    title: 'PTA meeting rescheduled',
    body: 'The PTA meeting is now on Saturday at 10:00 AM.'
  },
  {
    title: 'Fee reminder',
    body: 'Outstanding invoices need attention this week.'
  },
  {
    title: 'Attendance saved',
    body: 'Today\'s JSS2 register was updated.'
  }
];

const roleOptions: Array<{ label: string; value: UserRole; dashboard: string }> = [
  { label: 'Super Admin', value: 'super_admin', dashboard: '/super-admin/dashboard' },
  { label: 'School Admin', value: 'school_admin', dashboard: '/admin/dashboard' },
  { label: 'Accountant', value: 'accountant', dashboard: '/accountant/dashboard' },
  { label: 'Teacher', value: 'teacher', dashboard: '/teacher/dashboard' },
  { label: 'Parent', value: 'parent', dashboard: '/parent/dashboard' },
  { label: 'Student', value: 'student', dashboard: '/student/dashboard' }
];

const roleLabel = computed(() => {
  if (props.session?.role === 'super_admin') return 'Super Admin';
  if (props.session?.role === 'school_admin') return 'School Admin';
  if (props.session?.role === 'accountant') return 'Accountant';
  if (props.session?.role === 'teacher') return 'Teacher';
  if (props.session?.role === 'parent') return 'Parent';
  if (props.session?.role === 'student') return 'Student';
  if (props.session?.role) {
    return props.session.role
      .replaceAll('_', ' ')
      .replace(/\b\w/g, (char) => char.toUpperCase());
  }
  return 'Dashboard';
});

const initials = computed(() => {
  const source = props.session?.fullName || props.session?.email || 'U';
  return source
    .split(/[\s@.]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('');
});

function selectPreviewRole(role: UserRole) {
  if (!bypassAuth) return;

  const selectedRole = roleOptions.find((item) => item.value === role);
  if (!selectedRole) return;

  setPreviewRole(role);
  roleMenuOpen.value = false;
  router.push(selectedRole.dashboard);
}

function toggleRoleMenu() {
  closeMenus('role');
  roleMenuOpen.value = !roleMenuOpen.value;
}

function handleLogoutClick() {
  closeMenus();
  emit('logout');
}

function toggleSchoolMenu() {
  closeMenus('school');
  schoolMenuOpen.value = !schoolMenuOpen.value;
}

function toggleNotifications() {
  closeMenus('notifications');
  notificationsOpen.value = !notificationsOpen.value;
}

function toggleProfileMenu() {
  closeMenus('profile');
  profileMenuOpen.value = !profileMenuOpen.value;
}

function closeMenus(except?: 'role' | 'school' | 'notifications' | 'profile') {
  if (except !== 'role') roleMenuOpen.value = false;
  if (except !== 'school') schoolMenuOpen.value = false;
  if (except !== 'notifications') notificationsOpen.value = false;
  if (except !== 'profile') profileMenuOpen.value = false;
}

function focusSearch() {
  searchInput.value?.focus();
}

function goToNotifications() {
  closeMenus();
  router.push(getNotificationsPath());
}

function goToSettings() {
  closeMenus();
  router.push(getSettingsPath());
}

function getNotificationsPath() {
  if (props.session?.role === 'school_admin') return '/admin/notifications';
  if (props.session?.role === 'super_admin') return '/super-admin/dashboard';
  if (props.session?.role === 'accountant') return '/accountant/dashboard';
  if (props.session?.role === 'teacher') return '/teacher/dashboard';
  if (props.session?.role === 'parent') return '/parent/dashboard';
  if (props.session?.role === 'student') return '/student/dashboard';
  return '/admin/dashboard';
}

function getSettingsPath() {
  if (props.session?.role === 'school_admin') return '/admin/settings';
  if (props.session?.role === 'super_admin') return '/super-admin/schools';
  if (props.session?.role === 'accountant') return '/accountant/dashboard';
  if (props.session?.role === 'teacher') return '/teacher/dashboard';
  if (props.session?.role === 'parent') return '/parent/dashboard';
  if (props.session?.role === 'student') return '/student/dashboard';
  return '/admin/dashboard';
}

function handleKeydown(event: KeyboardEvent) {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault();
    focusSearch();
  }

  if (event.key === 'Escape') {
    closeMenus();
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown);
});

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown);
});
</script>
