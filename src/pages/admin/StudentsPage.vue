<template>
  <main class="page-shell space-y-5">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 class="text-2xl font-bold text-ink">Students</h1>
        <p class="text-sm text-slate-600">Manage admissions, profiles, classes, and guardians.</p>
      </div>
      <AppButton :icon="addCircleOutline" @click="openCreate">Add student</AppButton>
    </div>

    <LoadingSpinner v-if="loading" />
    <EmptyState v-else-if="students.length === 0" title="No students yet" description="Create classes and parents, then add students." :icon="peopleOutline" />
    <AppTable v-else>
      <template #head>
        <tr>
          <th class="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Student</th>
          <th class="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Class</th>
          <th class="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Parent</th>
          <th class="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Status</th>
          <th class="px-4 py-3 text-right text-xs font-semibold uppercase text-slate-500">Action</th>
        </tr>
      </template>
      <tr v-for="student in students" :key="student.id">
        <td class="px-4 py-4">
          <p class="font-semibold text-ink">{{ student.fullName }}</p>
          <p class="text-sm text-slate-600">{{ student.admissionNumber }} · {{ student.gender }}</p>
        </td>
        <td class="px-4 py-4 text-sm text-slate-600">{{ classLookup.get(student.classId) || 'Not assigned' }}</td>
        <td class="px-4 py-4 text-sm text-slate-600">{{ parentLookup.get(student.parentId) || 'Not assigned' }}</td>
        <td class="px-4 py-4">
          <span class="rounded-full px-2.5 py-1 text-xs font-semibold" :class="student.status === 'active' ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-700'">
            {{ student.status }}
          </span>
        </td>
        <td class="px-4 py-4 text-right">
          <AppButton :icon="createOutline" variant="ghost" @click="openEdit(student)">Edit</AppButton>
        </td>
      </tr>
    </AppTable>

    <AppModal :open="modalOpen" :title="selectedStudent ? 'Edit student' : 'Add student'" @close="modalOpen = false">
      <StudentForm :student="selectedStudent" :classes="classes" :parents="parents" :loading="saving" @submit="handleSave" />
    </AppModal>
  </main>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { addCircleOutline, createOutline, peopleOutline } from 'ionicons/icons';
import AppButton from '@/components/common/AppButton.vue';
import AppModal from '@/components/common/AppModal.vue';
import AppTable from '@/components/common/AppTable.vue';
import EmptyState from '@/components/common/EmptyState.vue';
import LoadingSpinner from '@/components/common/LoadingSpinner.vue';
import StudentForm from '@/components/forms/StudentForm.vue';
import { useAuth } from '@/composables/useAuth';
import { useClasses } from '@/composables/useClasses';
import { useParents } from '@/composables/useParents';
import { useStudents } from '@/composables/useStudents';
import { showToast } from '@/composables/useToast';
import { getErrorMessage } from '@/utils/errors';
import type { Student, StudentPayload } from '@/types/academic';

const { session } = useAuth();
const schoolId = session.value?.schoolId;
const { students, loading, load, save } = useStudents(schoolId);
const { classes, load: loadClasses } = useClasses(schoolId);
const { parents, load: loadParents } = useParents(schoolId);
const modalOpen = ref(false);
const saving = ref(false);
const selectedStudent = ref<Student | null>(null);

const classLookup = computed(() => new Map(classes.value.map((item) => [item.id, `${item.name} ${item.arm}`])));
const parentLookup = computed(() => new Map(parents.value.map((item) => [item.id, item.fullName])));

onMounted(async () => {
  await Promise.all([load(), loadClasses(), loadParents()]);
});

function openCreate() {
  selectedStudent.value = null;
  modalOpen.value = true;
}

function openEdit(student: Student) {
  selectedStudent.value = student;
  modalOpen.value = true;
}

async function handleSave(payload: StudentPayload) {
  saving.value = true;
  try {
    await save(payload, selectedStudent.value?.id);
    await loadParents();
    modalOpen.value = false;
    showToast('Student saved.', 'success');
  } catch (error) {
    showToast(getErrorMessage(error), 'danger');
  } finally {
    saving.value = false;
  }
}
</script>
