<template>
  <form class="space-y-5" @submit.prevent="submit">
    <div class="grid gap-4 sm:grid-cols-2">
      <AppInput v-model="form.title" label="Exam title" placeholder="First Term Examination" required />
      <AppInput v-model="form.term" label="Term" placeholder="First Term" required />
      <AppInput v-model="form.session" label="Session" placeholder="2026/2027" required />
      <label class="block">
        <span class="label">Class</span>
        <select v-model="form.classId" required class="min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm outline-none focus:border-palm focus:ring-2 focus:ring-emerald-100">
          <option value="" disabled>Select class</option>
          <option v-for="classRoom in classes" :key="classRoom.id" :value="classRoom.id">
            {{ classRoom.name }} {{ classRoom.arm }}
          </option>
        </select>
      </label>
    </div>

    <fieldset class="rounded-lg border border-slate-200 p-4">
      <legend class="px-1 text-sm font-semibold text-ink">Subjects</legend>
      <div class="mt-3 grid gap-3 sm:grid-cols-2">
        <label v-for="subject in subjects" :key="subject.id" class="flex items-center gap-2 text-sm text-slate-700">
          <input
            type="checkbox"
            :checked="selectedSubjects.includes(subject.id)"
            class="h-4 w-4 rounded border-slate-300 text-palm focus:ring-palm"
            @change="selectedSubjects = toggleArrayValue(selectedSubjects, subject.id)"
          >
          {{ subject.name }}
        </label>
      </div>
    </fieldset>

    <AppButton type="submit" :loading="loading" class="w-full">Save exam</AppButton>
  </form>
</template>

<script setup lang="ts">
import { reactive, ref, watch } from 'vue';
import AppButton from '@/components/common/AppButton.vue';
import AppInput from '@/components/common/AppInput.vue';
import type { ClassRoom, Subject } from '@/types/academic';
import type { Exam, ExamPayload } from '@/types/exams';
import { toggleArrayValue } from '@/utils/arrays';

const props = defineProps<{
  exam?: Exam | null;
  classes: ClassRoom[];
  subjects: Subject[];
  loading?: boolean;
}>();

const emit = defineEmits<{
  submit: [payload: ExamPayload];
}>();

const selectedSubjects = ref<string[]>([]);
const form = reactive({
  title: '',
  term: '',
  session: '',
  classId: ''
});

watch(
  () => props.exam,
  (exam) => {
    form.title = exam?.title ?? '';
    form.term = exam?.term ?? '';
    form.session = exam?.session ?? '';
    form.classId = exam?.classId ?? '';
    selectedSubjects.value = exam?.subjects.map((subject) => subject.subjectId) ?? [];
  },
  { immediate: true }
);

function submit() {
  emit('submit', {
    ...form,
    subjects: selectedSubjects.value.map((subjectId) => ({ subjectId, maxScore: 100 }))
  });
}
</script>
