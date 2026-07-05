<template>
  <form class="space-y-4" @submit.prevent="submit">
    <AppInput v-model="form.title" label="Title" required />
    <label class="block">
      <span class="label">Message</span>
      <textarea v-model="form.body" required class="min-h-28 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-palm focus:ring-2 focus:ring-emerald-100" />
    </label>
    <div class="grid gap-4 sm:grid-cols-3">
      <label class="block">
        <span class="label">Audience</span>
        <select v-model="form.audience" class="min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm outline-none focus:border-palm">
          <option value="all">All</option>
          <option value="teacher">Teachers</option>
          <option value="parent">Parents</option>
          <option value="student">Students</option>
          <option value="accountant">Accountants</option>
        </select>
      </label>
      <label class="block">
        <span class="label">Channel</span>
        <select v-model="form.channel" class="min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm outline-none focus:border-palm">
          <option value="in_app">In app</option>
          <option value="sms_placeholder">SMS placeholder</option>
          <option value="email_placeholder">Email placeholder</option>
        </select>
      </label>
      <label class="block">
        <span class="label">Status</span>
        <select v-model="form.status" class="min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm outline-none focus:border-palm">
          <option value="draft">Draft</option>
          <option value="sent">Sent</option>
        </select>
      </label>
    </div>
    <AppButton type="submit" :loading="loading" class="w-full">Save notification</AppButton>
  </form>
</template>

<script setup lang="ts">
import { reactive } from 'vue';
import AppButton from '@/components/common/AppButton.vue';
import AppInput from '@/components/common/AppInput.vue';
import type { NotificationPayload } from '@/types/notification';

defineProps<{
  loading?: boolean;
}>();

const emit = defineEmits<{
  submit: [payload: NotificationPayload];
}>();

const form = reactive<NotificationPayload>({
  title: '',
  body: '',
  audience: 'all',
  channel: 'in_app',
  status: 'draft'
});

function submit() {
  emit('submit', { ...form });
}
</script>
