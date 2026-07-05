<template>
  <main class="page-shell space-y-5">
    <div>
      <h1 class="text-2xl font-bold text-ink">Audit logs</h1>
      <p class="text-sm text-slate-600">Review recent tracked actions across the school workspace.</p>
    </div>

    <LoadingSpinner v-if="loading" />
    <EmptyState v-else-if="auditLogs.length === 0" title="No audit logs yet" description="System actions will appear here as they are recorded." :icon="shieldCheckmarkOutline" />
    <AppTable v-else>
      <template #head>
        <tr>
          <th class="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Module</th>
          <th class="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Action</th>
          <th class="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Actor</th>
          <th class="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Date</th>
        </tr>
      </template>
      <tr v-for="log in auditLogs" :key="log.id">
        <td class="px-4 py-4 font-semibold text-ink">{{ log.module }}</td>
        <td class="px-4 py-4 text-sm text-slate-600">{{ log.action }}</td>
        <td class="px-4 py-4 text-sm text-slate-600">{{ log.actorId }}</td>
        <td class="px-4 py-4 text-sm text-slate-600">{{ formatDate(log.createdAt) }}</td>
      </tr>
    </AppTable>
  </main>
</template>

<script setup lang="ts">
import { onMounted } from 'vue';
import { shieldCheckmarkOutline } from 'ionicons/icons';
import AppTable from '@/components/common/AppTable.vue';
import EmptyState from '@/components/common/EmptyState.vue';
import LoadingSpinner from '@/components/common/LoadingSpinner.vue';
import { useAuditLogs } from '@/composables/useAuditLogs';
import { useAuth } from '@/composables/useAuth';
import { formatDate } from '@/utils/dates';

const { session } = useAuth();
const { auditLogs, loading, load } = useAuditLogs(session.value?.role === 'super_admin' ? undefined : session.value?.schoolId);

onMounted(load);
</script>
