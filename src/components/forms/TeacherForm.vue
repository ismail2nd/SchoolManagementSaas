<template>
  <form class="space-y-5" @submit.prevent="submit">
    <div class="grid gap-4 sm:grid-cols-2">
      <AppInput v-model="form.fullName" label="Full name" autocomplete="name" required />
      <AppInput v-model="form.email" label="Email" type="email" autocomplete="email" required />
      <AppInput v-model="form.phone" label="Phone" type="tel" required />
      <label class="block">
        <span class="label">Status</span>
        <select v-model="form.status" class="min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none focus:border-palm focus:ring-2 focus:ring-emerald-100">
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
      </label>
    </div>

    <fieldset class="rounded-lg border border-slate-200 p-4">
      <legend class="px-1 text-sm font-semibold text-ink">Assigned classes</legend>
      <div class="mt-3 grid gap-2 sm:grid-cols-2">
        <label v-for="classRoom in classes" :key="classRoom.id" class="flex items-center gap-2 text-sm text-slate-700">
          <input
            type="checkbox"
            :checked="form.classes.includes(classRoom.id)"
            class="h-4 w-4 rounded border-slate-300 text-palm focus:ring-palm"
            @change="form.classes = toggleArrayValue(form.classes, classRoom.id)"
          >
          {{ classRoom.name }} {{ classRoom.arm }}
        </label>
        <p v-if="classes.length === 0" class="text-sm text-slate-500">Create classes to assign them here.</p>
      </div>
    </fieldset>

    <fieldset class="rounded-lg border border-slate-200 p-4">
      <legend class="px-1 text-sm font-semibold text-ink">Assigned subjects</legend>
      <div class="mt-3 grid gap-2 sm:grid-cols-2">
        <label v-for="subject in subjects" :key="subject.id" class="flex items-center gap-2 text-sm text-slate-700">
          <input
            type="checkbox"
            :checked="form.subjects.includes(subject.id)"
            class="h-4 w-4 rounded border-slate-300 text-palm focus:ring-palm"
            @change="form.subjects = toggleArrayValue(form.subjects, subject.id)"
          >
          {{ subject.name }}
        </label>
        <p v-if="subjects.length === 0" class="text-sm text-slate-500">Create subjects to assign them here.</p>
      </div>
    </fieldset>

    <AppButton type="submit" :loading="loading" class="w-full">
      Save teacher
    </AppButton>
  </form>
</template>

<script setup lang="ts">
import { reactive, watch } from 'vue';
import AppButton from '@/components/common/AppButton.vue';
import AppInput from '@/components/common/AppInput.vue';
import type { ClassRoom, Subject, Teacher, TeacherPayload } from '@/types/academic';
import { toggleArrayValue } from '@/utils/arrays';

const props = defineProps<{
  teacher?: Teacher | null;
  classes: ClassRoom[];
  subjects: Subject[];
  loading?: boolean;
}>();

const emit = defineEmits<{
  submit: [payload: TeacherPayload];
}>();

const form = reactive<TeacherPayload>({
  fullName: '',
  email: '',
  phone: '',
  subjects: [],
  classes: [],
  status: 'active'
});

watch(
  () => props.teacher,
  (teacher) => {
    form.fullName = teacher?.fullName ?? '';
    form.email = teacher?.email ?? '';
    form.phone = teacher?.phone ?? '';
    form.subjects = [...(teacher?.subjects ?? [])];
    form.classes = [...(teacher?.classes ?? [])];
    form.status = teacher?.status ?? 'active';
  },
  { immediate: true }
);

function submit() {
  emit('submit', { ...form, subjects: [...form.subjects], classes: [...form.classes] });
}
</script>
