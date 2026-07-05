<template>
  <form class="space-y-5" @submit.prevent="submit">
    <div class="grid gap-4 sm:grid-cols-2">
      <label class="block">
        <span class="label">Exam</span>
        <select v-model="examId" required class="min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm outline-none focus:border-palm focus:ring-2 focus:ring-emerald-100">
          <option value="" disabled>Select exam</option>
          <option v-for="exam in exams" :key="exam.id" :value="exam.id">{{ exam.title }} · {{ exam.term }}</option>
        </select>
      </label>
      <label class="block">
        <span class="label">Student</span>
        <select v-model="studentId" required class="min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm outline-none focus:border-palm focus:ring-2 focus:ring-emerald-100">
          <option value="" disabled>Select student</option>
          <option v-for="student in eligibleStudents" :key="student.id" :value="student.id">{{ student.fullName }}</option>
        </select>
      </label>
    </div>

    <div class="space-y-3">
      <div v-for="subject in selectedSubjects" :key="subject.id" class="grid gap-3 rounded-lg border border-slate-200 p-3 sm:grid-cols-[1fr_120px_120px] sm:items-end">
        <p class="font-semibold text-ink">{{ subject.name }}</p>
        <AppInput v-model="scoreInputs[subject.id].ca" label="CA" type="number" required />
        <AppInput v-model="scoreInputs[subject.id].exam" label="Exam" type="number" required />
      </div>
    </div>

    <AppInput v-model="teacherComment" label="Teacher comment" />
    <AppInput v-model="principalComment" label="Principal comment" />
    <AppButton type="submit" :loading="loading" class="w-full">Save result</AppButton>
  </form>
</template>

<script setup lang="ts">
import { computed, reactive, ref, watch } from 'vue';
import AppButton from '@/components/common/AppButton.vue';
import AppInput from '@/components/common/AppInput.vue';
import type { Student, Subject } from '@/types/academic';
import type { Exam, Result, ResultPayload } from '@/types/exams';
import { buildResultScore } from '@/utils/grades';

const props = defineProps<{
  result?: Result | null;
  exams: Exam[];
  students: Student[];
  subjects: Subject[];
  loading?: boolean;
}>();

const emit = defineEmits<{
  submit: [payload: ResultPayload];
}>();

const examId = ref('');
const studentId = ref('');
const teacherComment = ref('');
const principalComment = ref('');
const scoreInputs = reactive<Record<string, { ca: string; exam: string }>>({});

const selectedExam = computed(() => props.exams.find((exam) => exam.id === examId.value));
const eligibleStudents = computed(() => props.students.filter((student) => student.classId === selectedExam.value?.classId));
const selectedSubjects = computed(() => {
  const ids = selectedExam.value?.subjects.map((subject) => subject.subjectId) ?? [];
  return props.subjects.filter((subject) => ids.includes(subject.id));
});

watch(selectedSubjects, (subjects) => {
  subjects.forEach((subject) => {
    scoreInputs[subject.id] ??= { ca: '0', exam: '0' };
  });
});

watch(
  () => props.result,
  (result) => {
    examId.value = result?.examId ?? '';
    studentId.value = result?.studentId ?? '';
    teacherComment.value = result?.teacherComment ?? '';
    principalComment.value = result?.principalComment ?? '';
    result?.scores.forEach((score) => {
      scoreInputs[score.subjectId] = {
        ca: String(score.caScore),
        exam: String(score.examScore)
      };
    });
  },
  { immediate: true }
);

function submit() {
  if (!selectedExam.value) return;
  emit('submit', {
    studentId: studentId.value,
    classId: selectedExam.value.classId,
    examId: selectedExam.value.id,
    term: selectedExam.value.term,
    session: selectedExam.value.session,
    scores: selectedSubjects.value.map((subject) =>
      buildResultScore(subject.id, Number(scoreInputs[subject.id]?.ca ?? 0), Number(scoreInputs[subject.id]?.exam ?? 0))
    ),
    teacherComment: teacherComment.value,
    principalComment: principalComment.value
  });
}
</script>
