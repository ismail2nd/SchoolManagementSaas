<template>
  <AuthLayout>
    <section class="rounded-2xl border border-white/80 bg-white/92 px-7 py-8 shadow-2xl shadow-blue-950/10 backdrop-blur sm:px-9">
      <div class="text-center">
        <div class="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#5d7df2] text-2xl font-black text-white shadow-lg shadow-blue-600/25">
          {{ schoolConfig.initials }}
        </div>
        <p class="mt-6 text-lg font-black text-ink">Hello! Welcome back</p>
        <p class="mt-1 text-sm font-medium text-slate-500">Sign in to continue to your school console</p>
      </div>

      <div v-if="!hasFirebaseConfig" class="mt-6 rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm font-medium text-amber-800">
        Firebase environment values are missing. Copy `.env.example` to `.env`, add your project config, then restart the dev server.
      </div>

      <div v-else-if="!useFirebaseEmulators" class="mt-6 rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm font-medium text-amber-800">
        You are connected to the cloud Firebase project. For local testing, stop this server and run `npm run dev` with `npm run backend:local`.
      </div>

      <form class="mt-7 space-y-4" @submit.prevent="handleLogin">
        <label class="block">
          <span class="mb-1.5 block text-xs font-bold text-slate-600">Email</span>
          <span class="flex min-h-11 items-center gap-3 border border-slate-200 bg-white px-3.5 shadow-sm transition focus-within:border-[#5d7df2] focus-within:ring-4 focus-within:ring-blue-100">
            <IonIcon :icon="mailOutline" class="h-4 w-4 shrink-0 text-[#5d7df2]" />
            <input
              v-model="email"
              class="min-w-0 flex-1 bg-transparent text-sm font-semibold text-ink outline-none placeholder:font-medium placeholder:text-slate-300"
              autocomplete="email"
              placeholder="Enter your email address"
              required
              type="email"
            >
          </span>
        </label>

        <label class="block">
          <span class="mb-1.5 block text-xs font-bold text-slate-600">Password</span>
          <span class="flex min-h-11 items-center gap-3 border border-slate-200 bg-white px-3.5 shadow-sm transition focus-within:border-[#5d7df2] focus-within:ring-4 focus-within:ring-blue-100">
            <IonIcon :icon="lockClosedOutline" class="h-4 w-4 shrink-0 text-[#5d7df2]" />
            <input
              v-model="password"
              class="min-w-0 flex-1 bg-transparent text-sm font-semibold text-ink outline-none placeholder:font-medium placeholder:text-slate-300"
              autocomplete="current-password"
              placeholder="Enter your password"
              required
              :type="showPassword ? 'text' : 'password'"
            >
            <button class="p-1 text-slate-400 hover:text-ink" type="button" @click="showPassword = !showPassword">
              <IonIcon :icon="showPassword ? eyeOffOutline : eyeOutline" class="h-4 w-4" />
            </button>
          </span>
        </label>

        <div class="flex items-center justify-between gap-3 text-xs">
          <label class="inline-flex items-center gap-2 font-semibold text-slate-500">
            <input v-model="rememberDevice" class="h-3.5 w-3.5 border-slate-300 text-[#5d7df2] focus:ring-[#5d7df2]" type="checkbox">
            Remember me
          </label>
          <RouterLink class="font-bold text-[#5d7df2] hover:text-blue-700" to="/auth/forgot-password">
            Reset password?
          </RouterLink>
        </div>

        <button
          class="flex min-h-11 w-full items-center justify-center bg-[#5d7df2] px-4 text-sm font-black text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-70"
          :disabled="loading"
          type="submit"
        >
          <IonSpinner v-if="loading" name="crescent" class="h-4 w-4" />
          <span v-else>Login</span>
        </button>
      </form>

      <div class="my-5 flex items-center gap-3">
        <span class="h-px flex-1 bg-slate-200" />
        <span class="text-xs font-semibold text-slate-400">or</span>
        <span class="h-px flex-1 bg-slate-200" />
      </div>

      <div class="grid grid-cols-3 gap-3">
        <button
          v-for="account in primaryDemoAccounts"
          :key="account.email"
          class="flex min-h-11 items-center justify-center border border-slate-200 bg-white text-sm font-black text-slate-700 shadow-sm hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
          :title="account.label"
          type="button"
          @click="useDemoAccount(account.email)"
        >
          {{ account.short }}
        </button>
      </div>

      <details class="mt-4 rounded-lg border border-slate-200 bg-slate-50 p-3">
        <summary class="cursor-pointer text-xs font-black text-slate-600">More local test accounts</summary>
        <div class="mt-3 grid gap-2">
          <button
            v-for="account in secondaryDemoAccounts"
            :key="account.email"
            class="rounded-md bg-white px-3 py-2 text-left text-xs font-bold text-slate-600 hover:bg-blue-50 hover:text-blue-700"
            type="button"
            @click="useDemoAccount(account.email)"
          >
            <span class="font-black text-ink">{{ account.label }}</span>
            <span class="block">{{ account.email }}</span>
          </button>
        </div>
      </details>

      <div class="mt-6 text-center text-xs font-semibold text-slate-500">
        Don't have a school account?
        <RouterLink class="font-black text-[#5d7df2] hover:text-blue-700" to="/auth/register-school">
          Create one
        </RouterLink>
      </div>

      <RouterLink class="mt-3 block text-center text-xs font-semibold text-slate-400 hover:text-ink" to="/">
        Back to website
      </RouterLink>
    </section>
  </AuthLayout>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { RouterLink, useRoute, useRouter } from 'vue-router';
import { IonIcon, IonSpinner } from '@ionic/vue';
import {
  eyeOffOutline,
  eyeOutline,
  lockClosedOutline,
  mailOutline
} from 'ionicons/icons';
import AuthLayout from '@/layouts/AuthLayout.vue';
import { hasFirebaseConfig, useFirebaseEmulators } from '@/firebase/app';
import { login } from '@/services/authService';
import { refreshAuthSession } from '@/composables/useAuth';
import { showToast } from '@/composables/useToast';
import type { UserRole } from '@/types/auth';
import { getErrorMessage } from '@/utils/errors';
import { schoolConfig } from '@/config/school';

const router = useRouter();
const route = useRoute();
const email = ref('');
const password = ref('');
const loading = ref(false);
const showPassword = ref(false);
const rememberDevice = ref(true);

const demoAccounts = [
  { label: 'Super Admin', short: 'SA', email: 'super@school.test' },
  { label: 'School Admin', short: 'AD', email: 'admin@crescentheights.sch.ng' },
  { label: 'Teacher', short: 'TE', email: 'teacher@school.test' },
  { label: 'Accountant', short: 'AC', email: 'accountant@school.test' },
  { label: 'Parent', short: 'PA', email: 'parent@school.test' },
  { label: 'Student', short: 'ST', email: 'student@school.test' }
];

const primaryDemoAccounts = computed(() => demoAccounts.slice(0, 3));
const secondaryDemoAccounts = computed(() => demoAccounts.slice(3));

function useDemoAccount(accountEmail: string) {
  email.value = accountEmail;
  password.value = 'password123';
}

function getDashboardPath(role: UserRole): string {
  if (role === 'super_admin') return '/super-admin/dashboard';
  if (role === 'school_admin') return '/admin/dashboard';
  if (role === 'accountant') return '/accountant/dashboard';
  if (role === 'teacher') return '/teacher/dashboard';
  if (role === 'parent') return '/parent/dashboard';
  if (role === 'student') return '/student/dashboard';
  return '/unauthorized';
}

async function handleLogin() {
  loading.value = true;

  try {
    const session = await login({ email: email.value, password: password.value });
    await refreshAuthSession();

    const redirect = typeof route.query.redirect === 'string' ? route.query.redirect : '';
    if (redirect && redirect !== '/pending-approval') {
      router.replace(redirect);
      return;
    }

    if (session.status === 'pending') {
      router.replace('/pending-approval');
      return;
    }

    router.replace(getDashboardPath(session.role));
  } catch (error) {
    showToast(getErrorMessage(error), 'danger');
  } finally {
    loading.value = false;
  }
}
</script>
