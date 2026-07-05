<template>
  <main class="page-shell space-y-5">
    <h1 class="text-2xl font-bold text-ink">Results</h1>
    <LoadingSpinner v-if="loading" />
    <EmptyState v-else-if="results.length === 0" title="No results available" description="Published academic records will appear here." :icon="ribbonOutline" />
    <AppTable v-else>
      <template #head>
        <tr>
          <th class="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Term</th>
          <th class="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Average</th>
          <th class="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Total</th>
        </tr>
      </template>
      <tr v-for="result in results" :key="result.id">
        <td class="px-4 py-4 font-semibold text-ink">{{ result.term }} · {{ result.session }}</td>
        <td class="px-4 py-4 text-sm text-slate-600">{{ result.average }}%</td>
        <td class="px-4 py-4 text-sm text-slate-600">{{ result.total }}</td>
      </tr>
    </AppTable>
  </main>
</template>

<script setup lang="ts">
import { onMounted } from 'vue';
import { ribbonOutline } from 'ionicons/icons';
import AppTable from '@/components/common/AppTable.vue';
import EmptyState from '@/components/common/EmptyState.vue';
import LoadingSpinner from '@/components/common/LoadingSpinner.vue';
import { useAuth } from '@/composables/useAuth';
import { useResults } from '@/composables/useResults';

const { session } = useAuth();
const { results, loading, load } = useResults(session.value?.schoolId);

onMounted(load);
</script>
