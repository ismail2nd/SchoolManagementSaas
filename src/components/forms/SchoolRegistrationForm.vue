<template>
  <form class="space-y-5" @submit.prevent="submit">
    <div class="grid gap-4 sm:grid-cols-2">
      <AppInput v-model="form.schoolName" label="School name" required />
      <AppInput v-model="form.schoolEmail" label="School contact email" type="email" autocomplete="email" required />
      <AppInput v-model="form.schoolPhone" label="School phone" type="tel" required />
      <AppInput v-model="form.schoolAddress" label="School address" required />
    </div>

    <div class="border-t border-slate-200 pt-5">
      <h3 class="text-base font-semibold text-ink">First School Admin</h3>
      <div class="mt-4 grid gap-4 sm:grid-cols-2">
        <AppInput v-model="form.adminFullName" label="Full name" autocomplete="name" required />
        <AppInput v-model="form.adminEmail" label="Admin login email" type="email" autocomplete="email" required />
        <AppInput v-model="form.adminPhone" label="Admin phone" type="tel" required />
        <AppInput v-model="form.password" label="Password" type="password" autocomplete="new-password" required />
      </div>
    </div>

    <AppButton type="submit" :loading="loading" class="w-full">
      Register school
    </AppButton>
  </form>
</template>

<script setup lang="ts">
import { reactive } from 'vue';
import AppButton from '@/components/common/AppButton.vue';
import AppInput from '@/components/common/AppInput.vue';
import type { RegisterSchoolPayload } from '@/types/auth';

defineProps<{
  loading?: boolean;
}>();

const emit = defineEmits<{
  submit: [payload: RegisterSchoolPayload];
}>();

const form = reactive<RegisterSchoolPayload>({
  schoolName: '',
  schoolEmail: '',
  schoolPhone: '',
  schoolAddress: '',
  adminFullName: '',
  adminEmail: '',
  adminPhone: '',
  password: ''
});

function submit() {
  emit('submit', { ...form });
}
</script>
