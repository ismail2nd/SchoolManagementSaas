<template>
  <AuthLayout>
    <section>
      <div>
        <p class="text-3xl font-black leading-tight text-ink">Get Started</p>
        <p class="mt-2 text-xs font-semibold text-slate-400">
          New school?
          <RouterLink class="font-black text-[#159574] hover:text-[#0f735b]" to="/auth/register-school">
            Register
          </RouterLink>
        </p>
      </div>

      <div v-if="!hasFirebaseConfig" class="mt-6 rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm font-medium text-amber-800">
        Firebase environment values are missing. Copy `.env.example` to `.env`, add your project config, then restart the dev server.
      </div>

      <div v-else-if="!useFirebaseEmulators" class="mt-6 rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm font-medium text-amber-800">
        You are connected to the cloud Firebase project. For local testing, stop this server and run `npm run dev` with `npm run backend:local`.
      </div>

      <form class="mt-9 space-y-5" @submit.prevent="handleLogin">
        <label class="block">
          <span class="block text-[11px] font-semibold text-slate-400">Email</span>
          <span class="flex min-h-10 items-end gap-3 border-b border-emerald-200 bg-white transition focus-within:border-[#159574]">
            <input
              v-model="email"
              class="min-w-0 flex-1 bg-transparent py-2 text-sm font-semibold text-ink outline-none placeholder:font-medium placeholder:text-slate-300"
              autocomplete="email"
              placeholder="admin@crescentheights.sch.ng"
              required
              type="email"
            >
          </span>
        </label>

        <label class="block">
          <span class="block text-[11px] font-semibold text-slate-400">Password</span>
          <span class="flex min-h-10 items-end gap-3 border-b border-emerald-200 bg-white transition focus-within:border-[#159574]">
            <input
              v-model="password"
              class="min-w-0 flex-1 bg-transparent py-2 text-sm font-semibold text-ink outline-none placeholder:font-medium placeholder:text-slate-300"
              autocomplete="current-password"
              placeholder="Enter password"
              required
              :type="showPassword ? 'text' : 'password'"
            >
            <button class="mb-2 p-1 text-slate-400 hover:text-ink" type="button" @click="showPassword = !showPassword">
              <IonIcon :icon="showPassword ? eyeOffOutline : eyeOutline" class="h-4 w-4" />
            </button>
          </span>
        </label>

        <div class="flex items-center justify-between gap-3 text-xs">
          <label class="inline-flex items-center gap-2 font-semibold text-slate-500">
            <input v-model="rememberDevice" class="h-3.5 w-3.5 rounded border-emerald-200 text-[#20ae8e] focus:ring-[#20ae8e]" type="checkbox">
            Remember me
          </label>
          <RouterLink class="font-bold text-[#159574] hover:text-[#0f735b]" to="/auth/forgot-password">
            Reset password?
          </RouterLink>
        </div>

        <button
          class="mx-auto flex min-h-11 w-full max-w-[17rem] items-center justify-center rounded-md bg-[#20ae8e] px-4 text-sm font-black text-white shadow-lg shadow-emerald-900/15 transition hover:bg-[#179575] disabled:cursor-not-allowed disabled:opacity-70"
          :disabled="loading"
          type="submit"
        >
          <IonSpinner v-if="loading" name="crescent" class="h-4 w-4" />
          <span v-else>Sign In</span>
        </button>
      </form>

      <div class="my-6 flex items-center gap-3">
        <span class="h-px flex-1 bg-slate-200" />
        <span class="text-[11px] font-semibold text-slate-400">Or continue with demo</span>
        <span class="h-px flex-1 bg-slate-200" />
      </div>

      <div class="flex justify-center gap-4">
        <button
          v-for="account in primaryDemoAccounts"
          :key="account.email"
          class="flex h-11 w-11 items-center justify-center rounded-full border border-slate-100 bg-white text-xs font-black text-slate-700 shadow-lg shadow-slate-900/5 transition hover:-translate-y-0.5 hover:border-emerald-200 hover:text-[#159574]"
          :title="account.label"
          type="button"
          @click="useDemoAccount(account.email)"
        >
          {{ account.short }}
        </button>
      </div>

      <details class="mt-5 rounded-lg border border-emerald-100 bg-emerald-50/45 p-3">
        <summary class="cursor-pointer text-xs font-black text-slate-600">More local test accounts</summary>
        <div class="mt-3 grid gap-2">
          <button
            v-for="account in secondaryDemoAccounts"
            :key="account.email"
            class="rounded-md bg-white px-3 py-2 text-left text-xs font-bold text-slate-600 shadow-sm hover:bg-emerald-50 hover:text-[#159574]"
            type="button"
            @click="useDemoAccount(account.email)"
          >
            <span class="font-black text-ink">{{ account.label }}</span>
            <span class="block">{{ account.email }}</span>
          </button>
        </div>
      </details>

      <RouterLink class="mt-6 block text-center text-xs font-semibold text-slate-400 hover:text-ink" to="/">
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
  eyeOutline
} from 'ionicons/icons';
import AuthLayout from '@/layouts/AuthLayout.vue';
import { hasFirebaseConfig, useFirebaseEmulators } from '@/firebase/app';
import { login } from '@/services/authService';
import { refreshAuthSession } from '@/composables/useAuth';
import { showToast } from '@/composables/useToast';
import type { UserRole } from '@/types/auth';
import { getErrorMessage } from '@/utils/errors';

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
