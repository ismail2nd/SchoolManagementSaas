<template>
  <main class="page-shell space-y-6">
    <section class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <StatCard label="Total schools" :value="stats.total" :icon="businessOutline" tone="blue" />
      <StatCard label="Pending approval" :value="stats.pending" :icon="hourglassOutline" tone="gold" />
      <StatCard label="Active schools" :value="stats.active" :icon="checkmarkCircleOutline" tone="green" />
      <StatCard label="Suspended" :value="stats.suspended" :icon="pauseCircleOutline" tone="red" />
    </section>

    <section class="space-y-4">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 class="text-2xl font-bold text-ink">School approvals</h1>
          <p class="text-sm text-slate-600">Review and activate newly registered schools.</p>
        </div>
        <AppButton :icon="refreshOutline" variant="ghost" :loading="loading" @click="loadSchools">
          Refresh
        </AppButton>
      </div>

      <LoadingSpinner v-if="loading" />
      <EmptyState
        v-else-if="schools.length === 0"
        title="No schools yet"
        description="Registered schools will appear here for approval."
        :icon="businessOutline"
      />
      <SchoolApprovalTable
        v-else
        :schools="schools"
        :busy-id="busyId"
        @view="handleView"
        @approve="handleApprove"
        @suspend="handleSuspend"
        @reactivate="handleReactivate"
      />

      <SchoolDetailsModal
        :school="selectedSchool"
        :busy="Boolean(selectedSchool && busyId === selectedSchool.id)"
        @close="selectedSchool = null"
        @approve="handleApprove"
        @suspend="handleSuspend"
        @reactivate="handleReactivate"
      />
    </section>
  </main>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import {
  businessOutline,
  checkmarkCircleOutline,
  hourglassOutline,
  pauseCircleOutline,
  refreshOutline
} from 'ionicons/icons';
import AppButton from '@/components/common/AppButton.vue';
import EmptyState from '@/components/common/EmptyState.vue';
import LoadingSpinner from '@/components/common/LoadingSpinner.vue';
import SchoolDetailsModal from '@/components/dashboard/SchoolDetailsModal.vue';
import StatCard from '@/components/dashboard/StatCard.vue';
import SchoolApprovalTable from '@/components/tables/SchoolApprovalTable.vue';
import { approveSchool, getSchool, getSchoolStats, listSchools, reactivateSchool, suspendSchool } from '@/services/schoolService';
import { useAuth } from '@/composables/useAuth';
import { showToast } from '@/composables/useToast';
import { getErrorMessage } from '@/utils/errors';
import type { School } from '@/types/school';

const { session } = useAuth();
const schools = ref<School[]>([]);
const loading = ref(true);
const busyId = ref('');
const selectedSchool = ref<School | null>(null);

const stats = computed(() => getSchoolStats(schools.value));

onMounted(loadSchools);

async function loadSchools() {
  loading.value = true;

  try {
    schools.value = await listSchools();
  } catch (error) {
    showToast(getErrorMessage(error), 'danger');
  } finally {
    loading.value = false;
  }
}

async function handleView(school: School) {
  busyId.value = school.id;

  try {
    selectedSchool.value = (await getSchool(school.id)) ?? school;
  } catch (error) {
    selectedSchool.value = school;
    showToast(getErrorMessage(error), 'danger');
  } finally {
    busyId.value = '';
  }
}

async function handleApprove(school: School) {
  if (!session.value) return;
  busyId.value = school.id;

  try {
    await approveSchool(school, session.value.uid);
    await loadSchools();
    selectedSchool.value = null;
    showToast(`${school.name} is now active.`, 'success');
  } catch (error) {
    showToast(getErrorMessage(error), 'danger');
  } finally {
    busyId.value = '';
  }
}

async function handleSuspend(school: School) {
  if (!session.value) return;
  busyId.value = school.id;

  try {
    await suspendSchool(school, session.value.uid);
    await loadSchools();
    selectedSchool.value = null;
    showToast(`${school.name} has been suspended.`, 'warning');
  } catch (error) {
    showToast(getErrorMessage(error), 'danger');
  } finally {
    busyId.value = '';
  }
}

async function handleReactivate(school: School) {
  if (!session.value) return;
  busyId.value = school.id;

  try {
    await reactivateSchool(school, session.value.uid);
    await loadSchools();
    selectedSchool.value = null;
    showToast(`${school.name} has been reactivated.`, 'success');
  } catch (error) {
    showToast(getErrorMessage(error), 'danger');
  } finally {
    busyId.value = '';
  }
}
</script>
