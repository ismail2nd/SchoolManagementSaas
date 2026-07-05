<template>
  <AuthLayout>
    <div class="surface p-6 sm:p-8">
      <div class="mb-6">
        <p class="text-sm font-semibold uppercase tracking-wide text-palm">Account recovery</p>
        <h1 class="mt-2 text-2xl font-bold text-ink">Reset your password</h1>
      </div>

      <form class="space-y-4" @submit.prevent="handleReset">
        <AppInput v-model="email" label="Email address" type="email" autocomplete="email" required />
        <AppButton type="submit" :loading="loading" class="w-full">
          Send reset link
        </AppButton>
      </form>

      <RouterLink class="mt-5 inline-flex text-sm font-semibold text-palm" to="/auth/login">
        Back to login
      </RouterLink>
    </div>
  </AuthLayout>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { RouterLink } from 'vue-router';
import AuthLayout from '@/layouts/AuthLayout.vue';
import AppButton from '@/components/common/AppButton.vue';
import AppInput from '@/components/common/AppInput.vue';
import { requestPasswordReset } from '@/services/authService';
import { showToast } from '@/composables/useToast';
import { getErrorMessage } from '@/utils/errors';

const email = ref('');
const loading = ref(false);

async function handleReset() {
  loading.value = true;

  try {
    await requestPasswordReset(email.value);
    showToast('Password reset email sent.', 'success');
  } catch (error) {
    showToast(getErrorMessage(error), 'danger');
  } finally {
    loading.value = false;
  }
}
</script>
