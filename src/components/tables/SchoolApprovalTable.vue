<template>
  <AppTable>
    <template #head>
      <tr>
        <th class="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">School</th>
        <th class="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">Contact</th>
        <th class="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">Status</th>
        <th class="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">Created</th>
        <th class="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wide text-slate-500">Action</th>
      </tr>
    </template>

    <tr v-for="school in schools" :key="school.id">
      <td class="px-4 py-4">
        <p class="font-semibold text-ink">{{ school.name }}</p>
        <p class="text-sm text-slate-500">{{ school.address }}</p>
      </td>
      <td class="px-4 py-4 text-sm text-slate-600">
        <p>{{ school.email }}</p>
        <p>{{ school.phone }}</p>
      </td>
      <td class="px-4 py-4">
        <span class="inline-flex rounded-full px-2.5 py-1 text-xs font-semibold" :class="statusClass(school.status)">
          {{ school.status }}
        </span>
      </td>
      <td class="px-4 py-4 text-sm text-slate-600">{{ formatDate(school.createdAt) }}</td>
      <td class="px-4 py-4 text-right">
        <div class="flex flex-wrap justify-end gap-2">
          <AppButton
            :icon="eyeOutline"
            variant="ghost"
            @click="$emit('view', school)"
          >
            View
          </AppButton>
          <AppButton
            v-if="school.status === 'pending'"
            :loading="busyId === school.id"
            :icon="checkmarkCircleOutline"
            @click="$emit('approve', school)"
          >
            Approve
          </AppButton>
          <AppButton
            v-if="school.status === 'active'"
            :loading="busyId === school.id"
            :icon="pauseCircleOutline"
            variant="danger"
            @click="$emit('suspend', school)"
          >
            Suspend
          </AppButton>
          <AppButton
            v-if="school.status === 'suspended'"
            :loading="busyId === school.id"
            :icon="refreshCircleOutline"
            @click="$emit('reactivate', school)"
          >
            Reactivate
          </AppButton>
        </div>
      </td>
    </tr>
  </AppTable>
</template>

<script setup lang="ts">
import { checkmarkCircleOutline, eyeOutline, pauseCircleOutline, refreshCircleOutline } from 'ionicons/icons';
import AppButton from '@/components/common/AppButton.vue';
import AppTable from '@/components/common/AppTable.vue';
import type { School, SchoolStatus } from '@/types/school';
import { formatDate } from '@/utils/dates';

defineProps<{
  schools: School[];
  busyId?: string;
}>();

defineEmits<{
  view: [school: School];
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
