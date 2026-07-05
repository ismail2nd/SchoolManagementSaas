<template>
  <main class="page-shell space-y-5">
    <h1 class="text-2xl font-bold text-ink">Children</h1>
    <LoadingSpinner v-if="loading" />
    <EmptyState v-else-if="students.length === 0" title="No children linked" description="Linked students will appear here." :icon="peopleOutline" />
    <AppTable v-else>
      <template #head>
        <tr>
          <th class="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Name</th>
          <th class="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Admission no.</th>
          <th class="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Status</th>
        </tr>
      </template>
      <tr v-for="student in students" :key="student.id">
        <td class="px-4 py-4 font-semibold text-ink">{{ student.fullName }}</td>
        <td class="px-4 py-4 text-sm text-slate-600">{{ student.admissionNumber }}</td>
        <td class="px-4 py-4 text-sm text-slate-600">{{ student.status }}</td>
      </tr>
    </AppTable>
  </main>
</template>

<script setup lang="ts">
import { onMounted } from 'vue';
import { peopleOutline } from 'ionicons/icons';
import AppTable from '@/components/common/AppTable.vue';
import EmptyState from '@/components/common/EmptyState.vue';
import LoadingSpinner from '@/components/common/LoadingSpinner.vue';
import { useAuth } from '@/composables/useAuth';
import { useStudents } from '@/composables/useStudents';

const { session } = useAuth();
const { students, loading, load } = useStudents(session.value?.schoolId);

onMounted(load);
</script>
