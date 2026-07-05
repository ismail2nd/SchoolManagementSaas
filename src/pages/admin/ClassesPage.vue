<template>
  <main class="page-shell space-y-5">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 class="text-2xl font-bold text-ink">Classes and arms</h1>
        <p class="text-sm text-slate-600">Create class groups and assign class teachers.</p>
      </div>
      <AppButton :icon="addCircleOutline" @click="openCreate">Add class</AppButton>
    </div>

    <LoadingSpinner v-if="loading" />
    <EmptyState v-else-if="classes.length === 0" title="No classes yet" description="Create classes before adding students." :icon="schoolOutline" />
    <AppTable v-else>
      <template #head>
        <tr>
          <th class="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Class</th>
          <th class="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Arm</th>
          <th class="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Teacher</th>
          <th class="px-4 py-3 text-right text-xs font-semibold uppercase text-slate-500">Action</th>
        </tr>
      </template>
      <tr v-for="classRoom in classes" :key="classRoom.id">
        <td class="px-4 py-4 font-semibold text-ink">{{ classRoom.name }}</td>
        <td class="px-4 py-4 text-sm text-slate-600">{{ classRoom.arm }}</td>
        <td class="px-4 py-4 text-sm text-slate-600">{{ teacherLookup.get(classRoom.teacherId) || 'Not assigned' }}</td>
        <td class="px-4 py-4 text-right">
          <AppButton :icon="createOutline" variant="ghost" @click="openEdit(classRoom)">Edit</AppButton>
        </td>
      </tr>
    </AppTable>

    <AppModal :open="modalOpen" :title="selectedClass ? 'Edit class' : 'Add class'" @close="modalOpen = false">
      <ClassForm :class-room="selectedClass" :teachers="teachers" :loading="saving" @submit="handleSave" />
    </AppModal>
  </main>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { addCircleOutline, createOutline, schoolOutline } from 'ionicons/icons';
import AppButton from '@/components/common/AppButton.vue';
import AppModal from '@/components/common/AppModal.vue';
import AppTable from '@/components/common/AppTable.vue';
import EmptyState from '@/components/common/EmptyState.vue';
import LoadingSpinner from '@/components/common/LoadingSpinner.vue';
import ClassForm from '@/components/forms/ClassForm.vue';
import { useAuth } from '@/composables/useAuth';
import { useClasses } from '@/composables/useClasses';
import { useTeachers } from '@/composables/useTeachers';
import { showToast } from '@/composables/useToast';
import { getErrorMessage } from '@/utils/errors';
import type { ClassPayload, ClassRoom } from '@/types/academic';

const { session } = useAuth();
const schoolId = session.value?.schoolId;
const { classes, loading, load, save } = useClasses(schoolId);
const { teachers, load: loadTeachers } = useTeachers(schoolId);
const modalOpen = ref(false);
const saving = ref(false);
const selectedClass = ref<ClassRoom | null>(null);

const teacherLookup = computed(() => new Map(teachers.value.map((teacher) => [teacher.id, teacher.fullName])));

onMounted(async () => {
  await Promise.all([load(), loadTeachers()]);
});

function openCreate() {
  selectedClass.value = null;
  modalOpen.value = true;
}

function openEdit(classRoom: ClassRoom) {
  selectedClass.value = classRoom;
  modalOpen.value = true;
}

async function handleSave(payload: ClassPayload) {
  saving.value = true;
  try {
    await save(payload, selectedClass.value?.id);
    modalOpen.value = false;
    showToast('Class saved.', 'success');
  } catch (error) {
    showToast(getErrorMessage(error), 'danger');
  } finally {
    saving.value = false;
  }
}
</script>
