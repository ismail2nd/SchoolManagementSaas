<template>
  <main class="page-shell space-y-5">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 class="text-2xl font-bold text-ink">Teachers</h1>
        <p class="text-sm text-slate-600">Manage teachers and academic assignments.</p>
      </div>
      <AppButton :icon="addCircleOutline" @click="openCreate">Add teacher</AppButton>
    </div>

    <LoadingSpinner v-if="loading" />
    <EmptyState v-else-if="teachers.length === 0" title="No teachers yet" description="Add teachers, then assign them to classes and subjects." :icon="personOutline" />
    <AppTable v-else>
      <template #head>
        <tr>
          <th class="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Teacher</th>
          <th class="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Assignments</th>
          <th class="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Status</th>
          <th class="px-4 py-3 text-right text-xs font-semibold uppercase text-slate-500">Action</th>
        </tr>
      </template>
      <tr v-for="teacher in teachers" :key="teacher.id">
        <td class="px-4 py-4">
          <p class="font-semibold text-ink">{{ teacher.fullName }}</p>
          <p class="text-sm text-slate-600">{{ teacher.email }} · {{ teacher.phone }}</p>
        </td>
        <td class="px-4 py-4 text-sm text-slate-600">
          <p>{{ joinNames(teacher.classes, classLookup) }}</p>
          <p>{{ joinNames(teacher.subjects, subjectLookup) }}</p>
        </td>
        <td class="px-4 py-4">
          <span class="rounded-full px-2.5 py-1 text-xs font-semibold" :class="teacher.status === 'active' ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-700'">
            {{ teacher.status }}
          </span>
        </td>
        <td class="px-4 py-4 text-right">
          <AppButton :icon="createOutline" variant="ghost" @click="openEdit(teacher)">Edit</AppButton>
        </td>
      </tr>
    </AppTable>

    <AppModal :open="modalOpen" :title="selectedTeacher ? 'Edit teacher' : 'Add teacher'" @close="modalOpen = false">
      <TeacherForm :teacher="selectedTeacher" :classes="classes" :subjects="subjects" :loading="saving" @submit="handleSave" />
    </AppModal>
  </main>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { addCircleOutline, createOutline, personOutline } from 'ionicons/icons';
import AppButton from '@/components/common/AppButton.vue';
import AppModal from '@/components/common/AppModal.vue';
import AppTable from '@/components/common/AppTable.vue';
import EmptyState from '@/components/common/EmptyState.vue';
import LoadingSpinner from '@/components/common/LoadingSpinner.vue';
import TeacherForm from '@/components/forms/TeacherForm.vue';
import { useAuth } from '@/composables/useAuth';
import { useClasses } from '@/composables/useClasses';
import { useSubjects } from '@/composables/useSubjects';
import { useTeachers } from '@/composables/useTeachers';
import { showToast } from '@/composables/useToast';
import { getErrorMessage } from '@/utils/errors';
import { joinNames } from '@/utils/arrays';
import type { Teacher, TeacherPayload } from '@/types/academic';

const { session } = useAuth();
const schoolId = session.value?.schoolId;
const { teachers, loading, load, save } = useTeachers(schoolId);
const { classes, load: loadClasses } = useClasses(schoolId);
const { subjects, load: loadSubjects } = useSubjects(schoolId);
const modalOpen = ref(false);
const saving = ref(false);
const selectedTeacher = ref<Teacher | null>(null);

const classLookup = computed(() => new Map(classes.value.map((item) => [item.id, `${item.name} ${item.arm}`])));
const subjectLookup = computed(() => new Map(subjects.value.map((item) => [item.id, item.name])));

onMounted(async () => {
  await Promise.all([load(), loadClasses(), loadSubjects()]);
});

function openCreate() {
  selectedTeacher.value = null;
  modalOpen.value = true;
}

function openEdit(teacher: Teacher) {
  selectedTeacher.value = teacher;
  modalOpen.value = true;
}

async function handleSave(payload: TeacherPayload) {
  saving.value = true;
  try {
    await save(payload, selectedTeacher.value?.id);
    modalOpen.value = false;
    showToast('Teacher saved.', 'success');
  } catch (error) {
    showToast(getErrorMessage(error), 'danger');
  } finally {
    saving.value = false;
  }
}
</script>
