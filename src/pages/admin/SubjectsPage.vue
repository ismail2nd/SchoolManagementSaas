<template>
  <main class="page-shell space-y-5">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 class="text-2xl font-bold text-ink">Subjects</h1>
        <p class="text-sm text-slate-600">Map subjects to classes and teachers.</p>
      </div>
      <AppButton :icon="addCircleOutline" @click="openCreate">Add subject</AppButton>
    </div>

    <LoadingSpinner v-if="loading" />
    <EmptyState v-else-if="subjects.length === 0" title="No subjects yet" description="Create subjects for result and timetable setup." :icon="libraryOutline" />
    <AppTable v-else>
      <template #head>
        <tr>
          <th class="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Subject</th>
          <th class="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Classes</th>
          <th class="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Teachers</th>
          <th class="px-4 py-3 text-right text-xs font-semibold uppercase text-slate-500">Action</th>
        </tr>
      </template>
      <tr v-for="subject in subjects" :key="subject.id">
        <td class="px-4 py-4 font-semibold text-ink">{{ subject.name }}</td>
        <td class="px-4 py-4 text-sm text-slate-600">{{ joinNames(subject.classIds, classLookup) }}</td>
        <td class="px-4 py-4 text-sm text-slate-600">{{ joinNames(subject.teacherIds, teacherLookup) }}</td>
        <td class="px-4 py-4 text-right">
          <AppButton :icon="createOutline" variant="ghost" @click="openEdit(subject)">Edit</AppButton>
        </td>
      </tr>
    </AppTable>

    <AppModal :open="modalOpen" :title="selectedSubject ? 'Edit subject' : 'Add subject'" @close="modalOpen = false">
      <SubjectForm :subject="selectedSubject" :classes="classes" :teachers="teachers" :loading="saving" @submit="handleSave" />
    </AppModal>
  </main>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { addCircleOutline, createOutline, libraryOutline } from 'ionicons/icons';
import AppButton from '@/components/common/AppButton.vue';
import AppModal from '@/components/common/AppModal.vue';
import AppTable from '@/components/common/AppTable.vue';
import EmptyState from '@/components/common/EmptyState.vue';
import LoadingSpinner from '@/components/common/LoadingSpinner.vue';
import SubjectForm from '@/components/forms/SubjectForm.vue';
import { useAuth } from '@/composables/useAuth';
import { useClasses } from '@/composables/useClasses';
import { useSubjects } from '@/composables/useSubjects';
import { useTeachers } from '@/composables/useTeachers';
import { showToast } from '@/composables/useToast';
import { getErrorMessage } from '@/utils/errors';
import { joinNames } from '@/utils/arrays';
import type { Subject, SubjectPayload } from '@/types/academic';

const { session } = useAuth();
const schoolId = session.value?.schoolId;
const { subjects, loading, load, save } = useSubjects(schoolId);
const { classes, load: loadClasses } = useClasses(schoolId);
const { teachers, load: loadTeachers } = useTeachers(schoolId);
const modalOpen = ref(false);
const saving = ref(false);
const selectedSubject = ref<Subject | null>(null);

const classLookup = computed(() => new Map(classes.value.map((item) => [item.id, `${item.name} ${item.arm}`])));
const teacherLookup = computed(() => new Map(teachers.value.map((item) => [item.id, item.fullName])));

onMounted(async () => {
  await Promise.all([load(), loadClasses(), loadTeachers()]);
});

function openCreate() {
  selectedSubject.value = null;
  modalOpen.value = true;
}

function openEdit(subject: Subject) {
  selectedSubject.value = subject;
  modalOpen.value = true;
}

async function handleSave(payload: SubjectPayload) {
  saving.value = true;
  try {
    await save(payload, selectedSubject.value?.id);
    modalOpen.value = false;
    showToast('Subject saved.', 'success');
  } catch (error) {
    showToast(getErrorMessage(error), 'danger');
  } finally {
    saving.value = false;
  }
}
</script>
