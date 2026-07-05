<template>
  <main class="page-shell space-y-5">
    <div>
      <h1 class="text-2xl font-bold text-ink">Report cards</h1>
      <p class="text-sm text-slate-600">Generate PDF report cards from saved result records.</p>
    </div>

    <LoadingSpinner v-if="loading" />
    <EmptyState v-else-if="results.length === 0" title="No report cards available" description="Saved results will appear here for PDF generation." :icon="documentTextOutline" />
    <AppTable v-else>
      <template #head>
        <tr>
          <th class="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Student</th>
          <th class="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Term</th>
          <th class="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Average</th>
          <th class="px-4 py-3 text-right text-xs font-semibold uppercase text-slate-500">Action</th>
        </tr>
      </template>
      <tr v-for="result in results" :key="result.id">
        <td class="px-4 py-4 font-semibold text-ink">{{ studentLookup.get(result.studentId) || 'Unknown student' }}</td>
        <td class="px-4 py-4 text-sm text-slate-600">{{ result.term }} · {{ result.session }}</td>
        <td class="px-4 py-4 text-sm text-slate-600">{{ result.average }}%</td>
        <td class="px-4 py-4 text-right">
          <AppButton :icon="downloadOutline" variant="ghost" @click="downloadReport(result)">PDF</AppButton>
        </td>
      </tr>
    </AppTable>
  </main>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue';
import { documentTextOutline, downloadOutline } from 'ionicons/icons';
import AppButton from '@/components/common/AppButton.vue';
import AppTable from '@/components/common/AppTable.vue';
import EmptyState from '@/components/common/EmptyState.vue';
import LoadingSpinner from '@/components/common/LoadingSpinner.vue';
import { useAuth } from '@/composables/useAuth';
import { useResults } from '@/composables/useResults';
import { useStudents } from '@/composables/useStudents';
import { useSubjects } from '@/composables/useSubjects';
import { downloadSimplePdf } from '@/services/pdfService';
import type { Result } from '@/types/exams';

const { session } = useAuth();
const schoolId = session.value?.schoolId;
const { results, loading, load } = useResults(schoolId);
const { students, load: loadStudents } = useStudents(schoolId);
const { subjects, load: loadSubjects } = useSubjects(schoolId);

const studentLookup = computed(() => new Map(students.value.map((student) => [student.id, student.fullName])));
const subjectLookup = computed(() => new Map(subjects.value.map((subject) => [subject.id, subject.name])));

onMounted(async () => {
  await Promise.all([load(), loadStudents(), loadSubjects()]);
});

async function downloadReport(result: Result) {
  const studentName = studentLookup.value.get(result.studentId) || 'Unknown student';
  await downloadSimplePdf({
    title: `${studentName} Report Card`,
    fileName: `report-card-${result.id}.pdf`,
    lines: [
      `Term: ${result.term}`,
      `Session: ${result.session}`,
      `Average: ${result.average}%`,
      `Total: ${result.total}`,
      ...result.scores.map((score) => `${subjectLookup.value.get(score.subjectId) || 'Subject'}: ${score.total} (${score.grade})`),
      `Teacher: ${result.teacherComment}`,
      `Principal: ${result.principalComment}`
    ]
  });
}
</script>
