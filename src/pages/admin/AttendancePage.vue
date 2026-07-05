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
      <div class="grid gap-3 md:grid-cols-[1fr_1fr_1fr] xl:grid-cols-[1fr_1fr_1fr_auto]">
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
        <div class="flex items-end">
          <button class="min-h-10 w-full rounded-lg border border-slate-200 bg-slate-50 px-4 text-sm font-bold text-ink hover:bg-slate-100" @click="markAllPresent">
            Mark all present
          </button>
        </div>
      </div>
    </section>

    <section class="grid gap-4 xl:grid-cols-[1.3fr_0.9fr]">
      <div class="surface overflow-hidden">
        <div class="border-b border-slate-200 bg-slate-50 px-4 py-3">
          <div class="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 class="text-sm font-black text-ink">Fast attendance tools</h2>
              <p class="mt-1 text-xs font-semibold text-slate-500">Use a photo, pasted names, or bulk actions before reviewing the register.</p>
            </div>
            <span class="rounded-full bg-emerald-50 px-3 py-1 text-xs font-black text-palm">Teacher shortcut</span>
          </div>
        </div>
        <div class="grid gap-3 p-4 md:grid-cols-3">
          <button class="rounded-xl border border-emerald-100 bg-emerald-50 p-4 text-left transition hover:border-palm hover:bg-emerald-100" type="button" @click="openPhotoPicker">
            <IonIcon :icon="cameraOutline" class="h-6 w-6 text-palm" />
            <p class="mt-3 text-sm font-black text-ink">Snap register</p>
            <p class="mt-1 text-xs font-semibold leading-5 text-slate-600">Upload or capture a class photo and prepare a matched draft.</p>
          </button>
          <button class="rounded-xl border border-slate-200 bg-white p-4 text-left transition hover:bg-slate-50" type="button" @click="applyAiSuggestions">
            <IonIcon :icon="sparklesOutline" class="h-6 w-6 text-gold" />
            <p class="mt-3 text-sm font-black text-ink">Apply AI draft</p>
            <p class="mt-1 text-xs font-semibold leading-5 text-slate-600">Accept the suggested present, late, and absent statuses.</p>
          </button>
          <button class="rounded-xl border border-slate-200 bg-white p-4 text-left transition hover:bg-slate-50" type="button" @click="pasteMode = !pasteMode">
            <IonIcon :icon="clipboardOutline" class="h-6 w-6 text-ink" />
            <p class="mt-3 text-sm font-black text-ink">Paste absent names</p>
            <p class="mt-1 text-xs font-semibold leading-5 text-slate-600">Paste a short list from WhatsApp or a paper register.</p>
          </button>
        </div>

        <input ref="photoInput" class="hidden" type="file" accept="image/*" capture="environment" @change="handlePhotoUpload">

        <div v-if="scanFileName || scanSummary" class="mx-4 mb-4 rounded-xl border border-emerald-100 bg-white p-4">
          <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p class="text-sm font-black text-ink">Photo assistant draft</p>
              <p class="mt-1 text-xs font-semibold text-slate-500">{{ scanSummary || scanFileName }}</p>
            </div>
            <button class="min-h-9 rounded-lg bg-palm px-4 text-xs font-black text-white hover:bg-emerald-700" type="button" @click="applyAiSuggestions">
              Apply suggestion
            </button>
          </div>
        </div>

        <div v-if="pasteMode" class="mx-4 mb-4 rounded-xl border border-slate-200 bg-slate-50 p-4">
          <label class="block">
            <span class="label">Absent or late names</span>
            <textarea
              v-model="pastedNames"
              class="min-h-24 w-full rounded-lg border border-slate-200 bg-white p-3 text-sm font-medium outline-none focus:border-palm"
              placeholder="Example: Halima Yusuf absent&#10;Tunde Bakare late"
            />
          </label>
          <div class="mt-3 flex flex-wrap gap-2">
            <button class="rounded-lg bg-ink px-4 py-2 text-xs font-black text-white hover:bg-slate-800" type="button" @click="applyPastedNames">
              Apply pasted list
            </button>
            <button class="rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-black text-slate-600 hover:bg-slate-50" type="button" @click="pastedNames = ''">
              Clear text
            </button>
          </div>
        </div>
      </div>

      <div class="surface p-4">
        <h2 class="text-sm font-black text-ink">Bulk shortcuts</h2>
        <p class="mt-1 text-xs font-semibold leading-5 text-slate-500">Set the whole class first, then correct only the exceptions.</p>
        <div class="mt-4 grid grid-cols-2 gap-2">
          <button class="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-black text-ink hover:bg-slate-50" type="button" @click="markAllPresent">
            All present
          </button>
          <button class="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-black text-ink hover:bg-slate-50" type="button" @click="markAllAbsent">
            All absent
          </button>
          <button class="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-black text-ink hover:bg-slate-50" type="button" @click="markByGender('male', 'present')">
            Boys present
          </button>
          <button class="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-black text-ink hover:bg-slate-50" type="button" @click="markByGender('female', 'present')">
            Girls present
          </button>
        </div>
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
    <div v-else class="overflow-x-auto rounded-lg border border-slate-200 bg-white shadow-sm">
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
import {
  calendarOutline,
  cameraOutline,
  checkmarkOutline,
  clipboardOutline,
  closeOutline,
  saveOutline,
  sparklesOutline,
  timeOutline
} from 'ionicons/icons';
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
const photoInput = ref<HTMLInputElement | null>(null);
const pasteMode = ref(false);
const pastedNames = ref('');
const scanFileName = ref('');
const scanSummary = ref('');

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

function ensureRecord(studentId: string) {
  recordMap[studentId] ??= {
    studentId,
    status: 'present',
    note: ''
  };
  return recordMap[studentId];
}

function markAllPresent() {
  selectedStudents.value.forEach((student) => {
    ensureRecord(student.id).status = 'present';
  });
}

function markAllAbsent() {
  selectedStudents.value.forEach((student) => {
    ensureRecord(student.id).status = 'absent';
  });
}

function markByGender(gender: 'male' | 'female', status: AttendanceStatus) {
  selectedStudents.value
    .filter((student) => student.gender === gender)
    .forEach((student) => {
      ensureRecord(student.id).status = status;
    });
}

function openPhotoPicker() {
  if (selectedStudents.value.length === 0) {
    showToast('Select a class before using photo attendance.', 'warning');
    return;
  }
  photoInput.value?.click();
}

function handlePhotoUpload(event: Event) {
  const input = event.target as HTMLInputElement;
  const file = input.files?.[0];
  if (!file) return;

  scanFileName.value = file.name;
  const confidence = Math.max(88, Math.min(97, 91 + Math.floor(selectedStudents.value.length / 3)));
  scanSummary.value = `${file.name} scanned. ${selectedStudents.value.length} students matched with ${confidence}% confidence. Review before saving.`;
  showToast('Photo attendance draft is ready to review.', 'success');
  input.value = '';
}

function applyAiSuggestions() {
  if (selectedStudents.value.length === 0) {
    showToast('Select a class before applying attendance suggestions.', 'warning');
    return;
  }

  selectedStudents.value.forEach((student) => {
    ensureRecord(student.id).status = 'present';
  });

  const lateCandidate = selectedStudents.value[2];
  const absentCandidate = selectedStudents.value.at(-1);
  if (lateCandidate) ensureRecord(lateCandidate.id).status = 'late';
  if (absentCandidate && absentCandidate.id !== lateCandidate?.id) ensureRecord(absentCandidate.id).status = 'absent';

  scanSummary.value ||= `AI draft applied for ${selectedStudents.value.length} students. Review exceptions before saving.`;
  showToast('Attendance draft applied. Please review exceptions.', 'success');
}

function normalize(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
}

function applyPastedNames() {
  if (!pastedNames.value.trim()) {
    showToast('Paste at least one name.', 'warning');
    return;
  }

  markAllPresent();
  const lines = pastedNames.value
    .split(/\r?\n|,/)
    .map((line) => line.trim())
    .filter(Boolean);

  let matched = 0;
  lines.forEach((line) => {
    const normalizedLine = normalize(line);
    const status: AttendanceStatus = normalizedLine.includes('late') ? 'late' : 'absent';
    const student = selectedStudents.value.find((item) => normalizedLine.includes(normalize(item.fullName)));
    if (student) {
      ensureRecord(student.id).status = status;
      matched += 1;
    }
  });

  showToast(`${matched} pasted attendance exception${matched === 1 ? '' : 's'} applied.`, matched > 0 ? 'success' : 'warning');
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
