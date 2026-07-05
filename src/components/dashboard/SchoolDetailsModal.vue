<template>
  <AppModal
    :open="Boolean(school)"
    :title="school?.name ?? 'School details'"
    description="Review the registration record before changing school access."
    @close="$emit('close')"
  >
    <div v-if="school" class="space-y-5">
      <div class="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-200 bg-slate-50 p-4">
        <div>
          <p class="text-xs font-semibold uppercase text-slate-500">Current status</p>
          <span class="mt-2 inline-flex rounded-full px-2.5 py-1 text-xs font-semibold" :class="statusClass(school.status)">
            {{ school.status }}
          </span>
        </div>
        <div class="text-right text-sm text-slate-600">
          <p class="font-semibold text-ink">Registered</p>
          <p>{{ formatDate(school.createdAt) }}</p>
        </div>
      </div>

      <section class="grid gap-4 sm:grid-cols-2">
        <div class="rounded-lg border border-slate-200 p-4">
          <h3 class="text-sm font-bold uppercase text-slate-500">School information</h3>
          <dl class="mt-3 space-y-3 text-sm">
            <div>
              <dt class="text-slate-500">School name</dt>
              <dd class="font-semibold text-ink">{{ school.name }}</dd>
            </div>
            <div>
              <dt class="text-slate-500">School contact email</dt>
              <dd class="font-semibold text-ink">{{ school.email }}</dd>
            </div>
            <div>
              <dt class="text-slate-500">Phone</dt>
              <dd class="font-semibold text-ink">{{ school.phone }}</dd>
            </div>
            <div>
              <dt class="text-slate-500">Address</dt>
              <dd class="font-semibold text-ink">{{ school.address }}</dd>
            </div>
          </dl>
        </div>

        <div class="rounded-lg border border-slate-200 p-4">
          <h3 class="text-sm font-bold uppercase text-slate-500">First school admin</h3>
          <dl class="mt-3 space-y-3 text-sm">
            <div>
              <dt class="text-slate-500">Full name</dt>
              <dd class="font-semibold text-ink">{{ school.adminFullName || 'Not recorded' }}</dd>
            </div>
            <div>
              <dt class="text-slate-500">Admin login email</dt>
              <dd class="font-semibold text-ink">{{ school.adminEmail || 'Not recorded' }}</dd>
            </div>
            <div>
              <dt class="text-slate-500">Phone</dt>
              <dd class="font-semibold text-ink">{{ school.adminPhone || 'Not recorded' }}</dd>
            </div>
            <div>
              <dt class="text-slate-500">User ID</dt>
              <dd class="break-all font-mono text-xs text-ink">{{ school.createdBy }}</dd>
            </div>
          </dl>
        </div>
      </section>

      <section class="rounded-lg border border-slate-200 p-4">
        <h3 class="text-sm font-bold uppercase text-slate-500">Access history</h3>
        <dl class="mt-3 grid gap-3 text-sm sm:grid-cols-3">
          <div>
            <dt class="text-slate-500">Approved</dt>
            <dd class="font-semibold text-ink">{{ school.approvedAt ? formatDate(school.approvedAt) : 'Not yet' }}</dd>
          </div>
          <div>
            <dt class="text-slate-500">Suspended</dt>
            <dd class="font-semibold text-ink">{{ school.suspendedAt ? formatDate(school.suspendedAt) : 'Never' }}</dd>
          </div>
          <div>
            <dt class="text-slate-500">Reactivated</dt>
            <dd class="font-semibold text-ink">{{ school.reactivatedAt ? formatDate(school.reactivatedAt) : 'Never' }}</dd>
          </div>
        </dl>
      </section>

      <div class="flex flex-col-reverse gap-3 border-t border-slate-200 pt-5 sm:flex-row sm:justify-end">
        <AppButton variant="ghost" @click="$emit('close')">Close</AppButton>
        <AppButton
          v-if="school.status === 'pending'"
          :loading="busy"
          :icon="checkmarkCircleOutline"
          @click="$emit('approve', school)"
        >
          Approve school
        </AppButton>
        <AppButton
          v-if="school.status === 'active'"
          :loading="busy"
          :icon="pauseCircleOutline"
          variant="danger"
          @click="$emit('suspend', school)"
        >
          Suspend school
        </AppButton>
        <AppButton
          v-if="school.status === 'suspended'"
          :loading="busy"
          :icon="refreshCircleOutline"
          @click="$emit('reactivate', school)"
        >
          Reactivate school
        </AppButton>
      </div>
    </div>
  </AppModal>
</template>

<script setup lang="ts">
import { checkmarkCircleOutline, pauseCircleOutline, refreshCircleOutline } from 'ionicons/icons';
import AppButton from '@/components/common/AppButton.vue';
import AppModal from '@/components/common/AppModal.vue';
import type { School, SchoolStatus } from '@/types/school';
import { formatDate } from '@/utils/dates';

defineProps<{
  school: School | null;
  busy?: boolean;
}>();

defineEmits<{
  close: [];
  approve: [school: School];
  suspend: [school: School];
  reactivate: [school: School];
}>();

function statusClass(status: SchoolStatus) {
  return {
    'bg-amber-100 text-amber-800': status === 'pending',
    'bg-emerald-100 text-emerald-800': status === 'active',
    'bg-red-100 text-red-800': status === 'suspended'
  };
}
</script>
