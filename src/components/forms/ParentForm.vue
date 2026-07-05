<template>
  <form class="space-y-4" @submit.prevent="submit">
    <AppInput v-model="form.fullName" label="Full name" autocomplete="name" required />
    <AppInput v-model="form.phone" label="Phone number" type="tel" required />
    <AppInput v-model="form.email" label="Email address" type="email" autocomplete="email" required />
    <AppButton type="submit" :loading="loading" class="w-full">
      Save parent
    </AppButton>
  </form>
</template>

<script setup lang="ts">
import { reactive, watch } from 'vue';
import AppButton from '@/components/common/AppButton.vue';
import AppInput from '@/components/common/AppInput.vue';
import type { ParentPayload, ParentProfile } from '@/types/academic';

const props = defineProps<{
  parent?: ParentProfile | null;
  loading?: boolean;
}>();

const emit = defineEmits<{
  submit: [payload: ParentPayload];
}>();

const form = reactive<ParentPayload>({
  fullName: '',
  phone: '',
  email: ''
});

watch(
  () => props.parent,
  (parent) => {
    form.fullName = parent?.fullName ?? '';
    form.phone = parent?.phone ?? '';
    form.email = parent?.email ?? '';
  },
  { immediate: true }
);

function submit() {
  emit('submit', { ...form });
}
</script>
