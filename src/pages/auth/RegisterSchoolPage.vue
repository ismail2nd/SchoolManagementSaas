<template>
  <AuthLayout>
    <div class="surface p-6 sm:p-8">
      <div class="mb-6">
        <p class="text-sm font-semibold uppercase tracking-wide text-palm">School onboarding</p>
        <h1 class="mt-2 text-2xl font-bold text-ink">Register your school for approval</h1>
        <p class="mt-2 text-sm text-slate-600">
          Your account will be created immediately, but dashboard access starts after Super Admin approval.
        </p>
      </div>

      <div v-if="!hasFirebaseConfig" class="mb-5 rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">
        Firebase environment values are missing. Copy `.env.example` to `.env`, add your project config, then restart the dev server.
      </div>

      <div v-else-if="!useFirebaseEmulators" class="mb-5 rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">
        You are connected to the cloud Firebase project. For local testing, stop this server and run `npm run dev` with `npm run backend:local`.
      </div>

      <div v-if="registrationStatus" class="mb-5 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm font-medium text-emerald-800">
        {{ registrationStatus }}
      </div>

      <SchoolRegistrationForm :loading="loading" @submit="handleRegister" />

      <p class="mt-5 text-center text-sm text-slate-600">
        Already registered?
        <RouterLink class="font-semibold text-palm" to="/auth/login">Sign in</RouterLink>
      </p>
    </div>
  </AuthLayout>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { RouterLink, useRouter } from 'vue-router';
import AuthLayout from '@/layouts/AuthLayout.vue';
import SchoolRegistrationForm from '@/components/forms/SchoolRegistrationForm.vue';
import { hasFirebaseConfig, useFirebaseEmulators } from '@/firebase/app';
import { registerSchool } from '@/services/authService';
import { refreshAuthSession } from '@/composables/useAuth';
import { showToast } from '@/composables/useToast';
import { getErrorMessage } from '@/utils/errors';
import type { RegisterSchoolPayload } from '@/types/auth';

const router = useRouter();
const loading = ref(false);
const registrationStatus = ref('');

async function handleRegister(payload: RegisterSchoolPayload) {
  loading.value = true;
  registrationStatus.value = 'Starting school registration...';

  try {
    await registerSchool(payload, {
      onProgress: (message) => {
        registrationStatus.value = message;
      }
    });
    await refreshAuthSession();
    await showToast('School registered. Please wait for Super Admin approval.', 'success');
    router.replace('/pending-approval');
  } catch (error) {
    await showToast(getErrorMessage(error), 'danger');
  } finally {
    loading.value = false;
    registrationStatus.value = '';
  }
}
</script>
