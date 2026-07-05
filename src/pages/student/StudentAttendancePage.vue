<template>
  <main class="page-shell space-y-5">
    <h1 class="text-2xl font-bold text-ink">Attendance</h1>
    <LoadingSpinner v-if="loading" />
    <EmptyState v-else-if="sheets.length === 0" title="No attendance records" description="Attendance history will appear here." :icon="calendarOutline" />
    <AppTable v-else>
      <template #head>
        <tr>
          <th class="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Date</th>
          <th class="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Records</th>
        </tr>
      </template>
      <tr v-for="sheet in sheets" :key="sheet.id">
        <td class="px-4 py-4 font-semibold text-ink">{{ sheet.date }}</td>
        <td class="px-4 py-4 text-sm text-slate-600">{{ sheet.records.length }}</td>
      </tr>
    </AppTable>
  </main>
</template>

<script setup lang="ts">
import { onMounted } from 'vue';
import { calendarOutline } from 'ionicons/icons';
import AppTable from '@/components/common/AppTable.vue';
import EmptyState from '@/components/common/EmptyState.vue';
import LoadingSpinner from '@/components/common/LoadingSpinner.vue';
import { useAttendance } from '@/composables/useAttendance';
import { useAuth } from '@/composables/useAuth';

const { session } = useAuth();
const { sheets, loading, load } = useAttendance(session.value?.schoolId);

onMounted(load);
</script>
