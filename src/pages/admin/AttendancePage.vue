<template>
  <main class="page-shell space-y-4">
    <section class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 class="text-2xl font-black tracking-tight text-ink">Attendance register</h1>
        <p class="mt-1 text-sm text-slate-600">Mark daily attendance per class and arm.</p>
      </div>
      <AppButton :icon="saveOutline" :loading="saving" :disabled="selectedStudents.length === 0" @click="handleSave">
        Save register
      </AppButton>
    </section>

    <section class="surface p-4">
      <div class="grid gap-3 md:grid-cols-[1fr_1fr_1fr_1fr]">
        <label class="block">
          <span class="label">Class</span>
          <select v-model="classId" class="min-h-10 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm font-medium outline-none focus:border-palm">
            <option value="">Select class</option>
            <option v-for="classRoom in classes" :key="classRoom.id" :value="classRoom.id">
              {{ classRoom.name }}
            </option>
          </select>
        </label>
        <label class="block">
          <span class="label">Arm</span>
          <select v-model="classId" class="min-h-10 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm font-medium outline-none focus:border-palm">
            <option value="">Select arm</option>
            <option v-for="classRoom in classes" :key="classRoom.id" :value="classRoom.id">
              {{ classRoom.arm }}
            </option>
          </select>
        </label>
        <AppInput v-model="date" label="Date" type="date" />
        <button class="mt-6 min-h-10 rounded-lg border border-slate-200 bg-slate-50 px-4 text-sm font-bold text-ink hover:bg-slate-100" @click="markAllPresent">
          Mark all present
        </button>
      </div>
    </section>

    <section class="grid gap-3 md:grid-cols-3">
      <div class="surface flex items-center gap-4 p-4">
        <div class="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50 text-palm">
          <IonIcon :icon="checkmarkOutline" class="h-5 w-5" />
        </div>
        <div>
          <p class="text-xs font-medium text-slate-500">Present</p>
          <p class="text-2xl font-black text-ink">{{ statusCounts.present }}</p>
        </div>
      </div>
      <div class="surface flex items-center gap-4 p-4">
        <div class="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-50 text-gold">
          <IonIcon :icon="timeOutline" class="h-5 w-5" />
        </div>
        <div>
          <p class="text-xs font-medium text-slate-500">Late</p>
          <p class="text-2xl font-black text-ink">{{ statusCounts.late }}</p>
        </div>
      </div>
      <div class="surface flex items-center gap-4 p-4">
        <div class="flex h-10 w-10 items-center justify-center rounded-lg bg-red-50 text-red-600">
          <IonIcon :icon="closeOutline" class="h-5 w-5" />
        </div>
        <div>
          <p class="text-xs font-medium text-slate-500">Absent</p>
          <p class="text-2xl font-black text-ink">{{ statusCounts.absent }}</p>
        </div>
      </div>
    </section>

    <LoadingSpinner v-if="loading" />
    <EmptyState v-else-if="selectedStudents.length === 0" title="Select a class" description="Students assigned to the selected class will appear here." :icon="calendarOutline" />
    <div v-else class="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
      <table class="min-w-full text-sm">
        <thead class="bg-slate-50">
          <tr>
            <th class="w-12 px-4 py-3 text-left text-xs font-bold uppercase tracking-wide text-slate-500">#</th>
            <th class="px-4 py-3 text-left text-xs font-bold uppercase tracking-wide text-slate-500">Student</th>
            <th class="px-4 py-3 text-left text-xs font-bold uppercase tracking-wide text-slate-500">Adm. no.</th>
            <th class="px-4 py-3 text-right text-xs font-bold uppercase tracking-wide text-slate-500">Status</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-slate-100">
          <tr v-for="(student, index) in selectedStudents" :key="student.id" class="hover:bg-slate-50/80">
            <td class="px-4 py-4 text-slate-500">{{ index + 1 }}</td>
            <td class="px-4 py-4">
              <div class="flex items-center gap-3">
                <div class="flex h-9 w-9 items-center justify-center rounded-full bg-ink text-xs font-black text-white">
                  {{ initials(student.fullName) }}
                </div>
                <p class="font-bold text-ink">{{ student.fullName }}</p>
              </div>
            </td>
            <td class="px-4 py-4 font-medium text-slate-600">{{ student.admissionNumber }}</td>
            <td class="px-4 py-4">
              <div class="flex justify-end gap-1">
                <button
                  v-for="status in statuses"
                  :key="status"
                  class="rounded-lg border px-3 py-2 text-xs font-bold"
                  :class="statusButtonClass(student.id, status)"
                  @click="recordMap[student.id].status = status"
                >
                  {{ statusLabels[status] }}
                </button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </main>
</template>

<script setup lang="ts">
import { computed, onMounted, reactive, ref, watch } from 'vue';
import { IonIcon } from '@ionic/vue';
import { calendarOutline, checkmarkOutline, closeOutline, saveOutline, timeOutline } from 'ionicons/icons';
import AppButton from '@/components/common/AppButton.vue';
import AppInput from '@/components/common/AppInput.vue';
import EmptyState from '@/components/common/EmptyState.vue';
import LoadingSpinner from '@/components/common/LoadingSpinner.vue';
import { useAttendance } from '@/composables/useAttendance';
import { useAuth } from '@/composables/useAuth';
import { useClasses } from '@/composables/useClasses';
import { useStudents } from '@/composables/useStudents';
import { showToast } from '@/composables/useToast';
import { getErrorMessage } from '@/utils/errors';
import type { AttendanceRecord, AttendanceStatus } from '@/types/attendance';

const statuses: AttendanceStatus[] = ['present', 'late', 'absent'];
const statusLabels: Record<AttendanceStatus, string> = {
  present: 'Present',
  late: 'Late',
  absent: 'Absent',
  excused: 'Excused'
};

const { session } = useAuth();
const schoolId = session.value?.schoolId;
const { classes, load: loadClasses } = useClasses(schoolId);
const { students, load: loadStudents } = useStudents(schoolId);
const { loading, load, save } = useAttendance(schoolId);
const classId = ref('');
const date = ref(new Date().toISOString().slice(0, 10));
const saving = ref(false);
const recordMap = reactive<Record<string, AttendanceRecord>>({});

const selectedStudents = computed(() => students.value.filter((student) => student.classId === classId.value));
const statusCounts = computed(() => ({
  present: selectedStudents.value.filter((student) => recordMap[student.id]?.status === 'present').length,
  late: selectedStudents.value.filter((student) => recordMap[student.id]?.status === 'late').length,
  absent: selectedStudents.value.filter((student) => recordMap[student.id]?.status === 'absent').length
}));

onMounted(async () => {
  await Promise.all([load(), loadClasses(), loadStudents()]);
  if (!classId.value && classes.value[0]) classId.value = classes.value[0].id;
});

watch(selectedStudents, (items) => {
  items.forEach((student) => {
    recordMap[student.id] ??= {
      studentId: student.id,
      status: 'present',
      note: ''
    };
  });
});

function initials(name: string) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('');
}

function markAllPresent() {
  selectedStudents.value.forEach((student) => {
    recordMap[student.id].status = 'present';
  });
}

function statusButtonClass(studentId: string, status: AttendanceStatus) {
  const active = recordMap[studentId]?.status === status;
  if (!active) return 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50';
  if (status === 'present') return 'border-palm bg-palm text-white';
  if (status === 'late') return 'border-gold bg-gold text-ink';
  return 'border-red-500 bg-red-50 text-red-700';
}

async function handleSave() {
  if (!classId.value) {
    showToast('Select a class first.', 'warning');
    return;
  }

  saving.value = true;
  try {
    await save({
      classId: classId.value,
      date: date.value,
      records: selectedStudents.value.map((student) => recordMap[student.id])
    });
    showToast('Attendance saved.', 'success');
  } catch (error) {
    showToast(getErrorMessage(error), 'danger');
  } finally {
    saving.value = false;
  }
}
</script>
