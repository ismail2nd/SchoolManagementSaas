<template>
  <main class="page-shell space-y-5">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 class="text-2xl font-bold text-ink">Exams</h1>
        <p class="text-sm text-slate-600">Create exam groups and assign class subjects.</p>
      </div>
      <AppButton :icon="addCircleOutline" @click="openCreate">Add exam</AppButton>
    </div>

    <LoadingSpinner v-if="loading" />
    <EmptyState v-else-if="exams.length === 0" title="No exams yet" description="Create an exam before entering results." :icon="documentTextOutline" />
    <AppTable v-else>
      <template #head>
        <tr>
          <th class="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Exam</th>
          <th class="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Class</th>
          <th class="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Subjects</th>
          <th class="px-4 py-3 text-right text-xs font-semibold uppercase text-slate-500">Action</th>
        </tr>
      </template>
      <tr v-for="exam in exams" :key="exam.id">
        <td class="px-4 py-4">
          <p class="font-semibold text-ink">{{ exam.title }}</p>
          <p class="text-sm text-slate-600">{{ exam.term }} · {{ exam.session }}</p>
        </td>
        <td class="px-4 py-4 text-sm text-slate-600">{{ classLookup.get(exam.classId) || 'Unknown class' }}</td>
        <td class="px-4 py-4 text-sm text-slate-600">{{ exam.subjects.length }}</td>
        <td class="px-4 py-4 text-right">
          <AppButton :icon="createOutline" variant="ghost" @click="openEdit(exam)">Edit</AppButton>
        </td>
      </tr>
    </AppTable>

    <AppModal :open="modalOpen" :title="selectedExam ? 'Edit exam' : 'Add exam'" @close="modalOpen = false">
      <ExamForm :exam="selectedExam" :classes="classes" :subjects="subjects" :loading="saving" @submit="handleSave" />
    </AppModal>
  </main>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { addCircleOutline, createOutline, documentTextOutline } from 'ionicons/icons';
import AppButton from '@/components/common/AppButton.vue';
import AppModal from '@/components/common/AppModal.vue';
import AppTable from '@/components/common/AppTable.vue';
import EmptyState from '@/components/common/EmptyState.vue';
import LoadingSpinner from '@/components/common/LoadingSpinner.vue';
import ExamForm from '@/components/forms/ExamForm.vue';
import { useAuth } from '@/composables/useAuth';
import { useClasses } from '@/composables/useClasses';
import { useExams } from '@/composables/useExams';
import { useSubjects } from '@/composables/useSubjects';
import { showToast } from '@/composables/useToast';
import { getErrorMessage } from '@/utils/errors';
import type { Exam, ExamPayload } from '@/types/exams';

const { session } = useAuth();
const schoolId = session.value?.schoolId;
const { exams, loading, load, save } = useExams(schoolId);
const { classes, load: loadClasses } = useClasses(schoolId);
const { subjects, load: loadSubjects } = useSubjects(schoolId);
const modalOpen = ref(false);
const saving = ref(false);
const selectedExam = ref<Exam | null>(null);

const classLookup = computed(() => new Map(classes.value.map((item) => [item.id, `${item.name} ${item.arm}`])));

onMounted(async () => {
  await Promise.all([load(), loadClasses(), loadSubjects()]);
});

function openCreate() {
  selectedExam.value = null;
  modalOpen.value = true;
}

function openEdit(exam: Exam) {
  selectedExam.value = exam;
  modalOpen.value = true;
}

async function handleSave(payload: ExamPayload) {
  saving.value = true;
  try {
    await save(payload, selectedExam.value?.id);
    modalOpen.value = false;
    showToast('Exam saved.', 'success');
  } catch (error) {
    showToast(getErrorMessage(error), 'danger');
  } finally {
    saving.value = false;
  }
}
</script>
