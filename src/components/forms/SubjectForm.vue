<template>
  <form class="space-y-5" @submit.prevent="submit">
    <AppInput v-model="form.name" label="Subject name" placeholder="Mathematics" required />

    <fieldset class="rounded-lg border border-slate-200 p-4">
      <legend class="px-1 text-sm font-semibold text-ink">Classes offering this subject</legend>
      <div class="mt-3 grid gap-2 sm:grid-cols-2">
        <label v-for="classRoom in classes" :key="classRoom.id" class="flex items-center gap-2 text-sm text-slate-700">
          <input
            type="checkbox"
            :checked="form.classIds.includes(classRoom.id)"
            class="h-4 w-4 rounded border-slate-300 text-palm focus:ring-palm"
            @change="form.classIds = toggleArrayValue(form.classIds, classRoom.id)"
          >
          {{ classRoom.name }} {{ classRoom.arm }}
        </label>
        <p v-if="classes.length === 0" class="text-sm text-slate-500">Create classes to assign them here.</p>
      </div>
    </fieldset>

    <fieldset class="rounded-lg border border-slate-200 p-4">
      <legend class="px-1 text-sm font-semibold text-ink">Subject teachers</legend>
      <div class="mt-3 grid gap-2 sm:grid-cols-2">
        <label v-for="teacher in teachers" :key="teacher.id" class="flex items-center gap-2 text-sm text-slate-700">
          <input
            type="checkbox"
            :checked="form.teacherIds.includes(teacher.id)"
            class="h-4 w-4 rounded border-slate-300 text-palm focus:ring-palm"
            @change="form.teacherIds = toggleArrayValue(form.teacherIds, teacher.id)"
          >
          {{ teacher.fullName }}
        </label>
        <p v-if="teachers.length === 0" class="text-sm text-slate-500">Create teachers to assign them here.</p>
      </div>
    </fieldset>

    <AppButton type="submit" :loading="loading" class="w-full">
      Save subject
    </AppButton>
  </form>
</template>

<script setup lang="ts">
import { reactive, watch } from 'vue';
import AppButton from '@/components/common/AppButton.vue';
import AppInput from '@/components/common/AppInput.vue';
import type { ClassRoom, Subject, SubjectPayload, Teacher } from '@/types/academic';
import { toggleArrayValue } from '@/utils/arrays';

const props = defineProps<{
  subject?: Subject | null;
  classes: ClassRoom[];
  teachers: Teacher[];
  loading?: boolean;
}>();

const emit = defineEmits<{
  submit: [payload: SubjectPayload];
}>();

const form = reactive<SubjectPayload>({
  name: '',
  classIds: [],
  teacherIds: []
});

watch(
  () => props.subject,
  (subject) => {
    form.name = subject?.name ?? '';
    form.classIds = [...(subject?.classIds ?? [])];
    form.teacherIds = [...(subject?.teacherIds ?? [])];
  },
  { immediate: true }
);

function submit() {
  emit('submit', { ...form, classIds: [...form.classIds], teacherIds: [...form.teacherIds] });
}
</script>
