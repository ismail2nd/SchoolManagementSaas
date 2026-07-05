<template>
  <main class="page-shell space-y-5">
    <h1 class="text-2xl font-bold text-ink">My classes</h1>
    <LoadingSpinner v-if="loading" />
    <EmptyState v-else-if="classes.length === 0" title="No classes available" description="Class assignments will appear here." :icon="schoolOutline" />
    <AppTable v-else>
      <template #head>
        <tr>
          <th class="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Class</th>
          <th class="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Arm</th>
        </tr>
      </template>
      <tr v-for="classRoom in classes" :key="classRoom.id">
        <td class="px-4 py-4 font-semibold text-ink">{{ classRoom.name }}</td>
        <td class="px-4 py-4 text-sm text-slate-600">{{ classRoom.arm }}</td>
      </tr>
    </AppTable>
  </main>
</template>

<script setup lang="ts">
import { onMounted } from 'vue';
import { schoolOutline } from 'ionicons/icons';
import AppTable from '@/components/common/AppTable.vue';
import EmptyState from '@/components/common/EmptyState.vue';
import LoadingSpinner from '@/components/common/LoadingSpinner.vue';
import { useAuth } from '@/composables/useAuth';
import { useClasses } from '@/composables/useClasses';

const { session } = useAuth();
const { classes, loading, load } = useClasses(session.value?.schoolId);

onMounted(load);
</script>
