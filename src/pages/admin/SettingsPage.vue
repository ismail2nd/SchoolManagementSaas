<template>
  <main class="page-shell space-y-6">
    <section class="surface p-6">
      <div class="mb-6">
        <p class="text-sm font-semibold uppercase tracking-wide text-palm">Settings</p>
        <h1 class="mt-2 text-2xl font-bold text-ink">School profile</h1>
        <p class="mt-2 text-sm text-slate-600">Manage school identity and branding values used across generated documents.</p>
      </div>

      <LoadingSpinner v-if="loading" />
      <form v-else class="space-y-4" @submit.prevent="handleSave">
        <div class="grid gap-4 sm:grid-cols-2">
          <AppInput v-model="form.name" label="School name" required />
          <AppInput v-model="form.email" label="Email" type="email" required />
          <AppInput v-model="form.phone" label="Phone" required />
          <AppInput v-model="form.logoUrl" label="Logo URL" />
          <label class="block sm:col-span-2">
            <span class="label">Address</span>
            <textarea v-model="form.address" class="min-h-24 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-palm focus:ring-2 focus:ring-emerald-100" />
          </label>
        </div>
        <div class="flex justify-end">
          <AppButton type="submit" :loading="saving">Save settings</AppButton>
        </div>
      </form>
    </section>
  </main>
</template>

<script setup lang="ts">
import { onMounted, reactive, ref, watch } from 'vue';
import AppButton from '@/components/common/AppButton.vue';
import AppInput from '@/components/common/AppInput.vue';
import LoadingSpinner from '@/components/common/LoadingSpinner.vue';
import { useAuth } from '@/composables/useAuth';
import { useCurrentSchool } from '@/composables/useCurrentSchool';
import { showToast } from '@/composables/useToast';
import { updateSchoolSettings } from '@/services/schoolService';
import { getErrorMessage } from '@/utils/errors';

const { session } = useAuth();
const { school, loading, load } = useCurrentSchool();
const saving = ref(false);
const form = reactive({
  name: '',
  address: '',
  phone: '',
  email: '',
  logoUrl: ''
});

onMounted(() => load(session.value?.schoolId));

watch(
  school,
  (value) => {
    form.name = value?.name ?? '';
    form.address = value?.address ?? '';
    form.phone = value?.phone ?? '';
    form.email = value?.email ?? session.value?.email ?? '';
    form.logoUrl = value?.logoUrl ?? '';
  },
  { immediate: true }
);

async function handleSave() {
  if (!session.value?.schoolId) return;
  saving.value = true;
  try {
    await updateSchoolSettings(session.value.schoolId, { ...form });
    await load(session.value.schoolId);
    showToast('Settings saved.', 'success');
  } catch (error) {
    showToast(getErrorMessage(error), 'danger');
  } finally {
    saving.value = false;
  }
}
</script>
