<template>
  <main class="page-shell space-y-6">
    <div>
      <h1 class="text-2xl font-bold text-ink">Analytics</h1>
      <p class="text-sm text-slate-600">Operational snapshot across records, attendance, fees, and academics.</p>
    </div>

    <section class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <StatCard label="Students" :value="students.length" :icon="peopleOutline" tone="blue" />
      <StatCard label="Teachers" :value="teachers.length" :icon="personOutline" tone="green" />
      <StatCard label="Outstanding fees" :value="formatMoney(feeStats.outstanding)" :icon="cardOutline" tone="gold" />
      <StatCard label="Result records" :value="results.length" :icon="ribbonOutline" tone="red" />
    </section>

    <section class="grid gap-4 lg:grid-cols-2">
      <div class="surface p-5">
        <h2 class="font-bold text-ink">Attendance coverage</h2>
        <p class="mt-2 text-3xl font-bold text-palm">{{ attendanceSheets.length }}</p>
        <p class="text-sm text-slate-600">Saved attendance sheets</p>
      </div>
      <div class="surface p-5">
        <h2 class="font-bold text-ink">Finance collection rate</h2>
        <p class="mt-2 text-3xl font-bold text-palm">{{ collectionRate }}%</p>
        <p class="text-sm text-slate-600">Collected against expected fees</p>
      </div>
    </section>
  </main>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue';
import { cardOutline, peopleOutline, personOutline, ribbonOutline } from 'ionicons/icons';
import StatCard from '@/components/dashboard/StatCard.vue';
import { useAttendance } from '@/composables/useAttendance';
import { useAuth } from '@/composables/useAuth';
import { useFees } from '@/composables/useFees';
import { useResults } from '@/composables/useResults';
import { useStudents } from '@/composables/useStudents';
import { useTeachers } from '@/composables/useTeachers';
import { getFeeStats } from '@/services/feeService';
import { formatMoney } from '@/utils/formatMoney';

const { session } = useAuth();
const schoolId = session.value?.schoolId;
const { students, load: loadStudents } = useStudents(schoolId);
const { teachers, load: loadTeachers } = useTeachers(schoolId);
const { fees, load: loadFees } = useFees(schoolId);
const { sheets: attendanceSheets, load: loadAttendance } = useAttendance(schoolId);
const { results, load: loadResults } = useResults(schoolId);

const feeStats = computed(() => getFeeStats(fees.value));
const collectionRate = computed(() => {
  if (feeStats.value.expected === 0) return 0;
  return Math.round((feeStats.value.collected / feeStats.value.expected) * 100);
});

onMounted(async () => {
  await Promise.all([loadStudents(), loadTeachers(), loadFees(), loadAttendance(), loadResults()]);
});
</script>
