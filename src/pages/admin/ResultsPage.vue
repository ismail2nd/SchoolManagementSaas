<template>
  <main class="page-shell space-y-5">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 class="text-2xl font-bold text-ink">Results</h1>
        <p class="text-sm text-slate-600">Enter scores, calculate grades, and prepare report cards.</p>
      </div>
      <AppButton :icon="addCircleOutline" @click="openCreate">Add result</AppButton>
    </div>

    <LoadingSpinner v-if="loading" />
    <EmptyState v-else-if="results.length === 0" title="No results yet" description="Create exams and students, then add result records." :icon="ribbonOutline" />
    <AppTable v-else>
      <template #head>
        <tr>
          <th class="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Student</th>
          <th class="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Exam</th>
          <th class="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Average</th>
          <th class="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Total</th>
          <th class="px-4 py-3 text-right text-xs font-semibold uppercase text-slate-500">Action</th>
        </tr>
      </template>
      <tr v-for="result in results" :key="result.id">
        <td class="px-4 py-4 font-semibold text-ink">{{ studentLookup.get(result.studentId) || 'Unknown student' }}</td>
        <td class="px-4 py-4 text-sm text-slate-600">{{ examLookup.get(result.examId) || result.term }}</td>
        <td class="px-4 py-4 text-sm text-slate-600">{{ result.average }}%</td>
        <td class="px-4 py-4 text-sm text-slate-600">{{ result.total }}</td>
        <td class="px-4 py-4 text-right">
          <AppButton :icon="createOutline" variant="ghost" @click="openEdit(result)">Edit</AppButton>
        </td>
      </tr>
    </AppTable>

    <AppModal :open="modalOpen" :title="selectedResult ? 'Edit result' : 'Add result'" @close="modalOpen = false">
      <ResultForm :result="selectedResult" :exams="exams" :students="students" :subjects="subjects" :loading="saving" @submit="handleSave" />
    </AppModal>
  </main>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { addCircleOutline, createOutline, ribbonOutline } from 'ionicons/icons';
import AppButton from '@/components/common/AppButton.vue';
import AppModal from '@/components/common/AppModal.vue';
import AppTable from '@/components/common/AppTable.vue';
import EmptyState from '@/components/common/EmptyState.vue';
import LoadingSpinner from '@/components/common/LoadingSpinner.vue';
import ResultForm from '@/components/forms/ResultForm.vue';
import { useAuth } from '@/composables/useAuth';
import { useExams } from '@/composables/useExams';
import { useResults } from '@/composables/useResults';
import { useStudents } from '@/composables/useStudents';
import { useSubjects } from '@/composables/useSubjects';
import { showToast } from '@/composables/useToast';
import { getErrorMessage } from '@/utils/errors';
import type { Result, ResultPayload } from '@/types/exams';

const { session } = useAuth();
const schoolId = session.value?.schoolId;
const { results, loading, load, save } = useResults(schoolId);
const { exams, load: loadExams } = useExams(schoolId);
const { students, load: loadStudents } = useStudents(schoolId);
const { subjects, load: loadSubjects } = useSubjects(schoolId);
const modalOpen = ref(false);
const saving = ref(false);
const selectedResult = ref<Result | null>(null);

const studentLookup = computed(() => new Map(students.value.map((item) => [item.id, item.fullName])));
const examLookup = computed(() => new Map(exams.value.map((item) => [item.id, item.title])));

onMounted(async () => {
  await Promise.all([load(), loadExams(), loadStudents(), loadSubjects()]);
});

function openCreate() {
  selectedResult.value = null;
  modalOpen.value = true;
}

function openEdit(result: Result) {
  selectedResult.value = result;
  modalOpen.value = true;
}

async function handleSave(payload: ResultPayload) {
  saving.value = true;
  try {
    await save(payload, selectedResult.value?.id);
    modalOpen.value = false;
    showToast('Result saved.', 'success');
  } catch (error) {
    showToast(getErrorMessage(error), 'danger');
  } finally {
    saving.value = false;
  }
}
</script>
