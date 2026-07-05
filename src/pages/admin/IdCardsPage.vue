<template>
  <main class="page-shell space-y-5">
    <section class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p class="text-xs font-black uppercase text-palm">Identity management</p>
        <h1 class="mt-1 text-2xl font-black tracking-tight text-ink">ID card generator</h1>
        <p class="mt-1 text-sm text-slate-600">Design, preview, and export school ID cards for students and staff.</p>
      </div>
      <AppButton :icon="downloadOutline" :disabled="selectedCards.length === 0" @click="handleDownload">
        Download PDF
      </AppButton>
    </section>

    <section class="grid gap-4 xl:grid-cols-[22rem_1fr]">
      <aside class="surface overflow-hidden">
        <div class="border-b border-slate-200 bg-slate-50 px-4 py-3">
          <h2 class="text-sm font-black text-ink">Card setup</h2>
          <p class="mt-1 text-xs font-semibold text-slate-500">Choose the people and visual style.</p>
        </div>
        <div class="space-y-4 p-4">
          <label class="block">
            <span class="label">People</span>
            <select v-model="cardType" class="field">
              <option value="students">Students</option>
              <option value="staff">Staff</option>
              <option value="both">Students and staff</option>
            </select>
          </label>

          <label class="block">
            <span class="label">Class filter</span>
            <select v-model="classFilter" class="field" :disabled="cardType === 'staff'">
              <option value="">All classes</option>
              <option v-for="classRoom in classes" :key="classRoom.id" :value="classRoom.id">
                {{ classRoom.name }} {{ classRoom.arm }}
              </option>
            </select>
          </label>

          <div>
            <span class="label">Theme</span>
            <div class="grid grid-cols-3 gap-2">
              <button
                v-for="option in themes"
                :key="option.value"
                class="rounded-lg border p-2 text-left text-xs font-black transition"
                :class="theme === option.value ? 'border-palm bg-emerald-50 text-palm' : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'"
                type="button"
                @click="theme = option.value"
              >
                <span class="block h-5 rounded" :class="option.swatch" />
                <span class="mt-2 block">{{ option.label }}</span>
              </button>
            </div>
          </div>

          <div class="grid grid-cols-2 gap-3">
            <AppInput v-model="issueDate" label="Issue date" type="date" />
            <AppInput v-model="expiryDate" label="Expiry date" type="date" />
          </div>

          <div class="rounded-lg border border-emerald-100 bg-emerald-50 p-3">
            <div class="flex items-start gap-3">
              <IonIcon :icon="sparklesOutline" class="mt-0.5 h-5 w-5 text-palm" />
              <div>
                <p class="text-sm font-black text-ink">Smart batch export</p>
                <p class="mt-1 text-xs font-semibold leading-5 text-slate-600">
                  Cards include school details, role, admission/staff ID, dates, and a scannable verification pattern.
                </p>
              </div>
            </div>
          </div>

          <div class="flex gap-2">
            <button class="min-h-10 flex-1 rounded-lg border border-slate-200 bg-white text-sm font-black text-ink hover:bg-slate-50" type="button" @click="selectAll">
              Select all
            </button>
            <button class="min-h-10 flex-1 rounded-lg border border-slate-200 bg-white text-sm font-black text-slate-600 hover:bg-slate-50" type="button" @click="selectedIds = []">
              Clear
            </button>
          </div>
        </div>
      </aside>

      <section class="space-y-4">
        <div class="grid gap-3 sm:grid-cols-3">
          <div class="surface p-4">
            <p class="text-xs font-bold uppercase text-slate-500">Available</p>
            <p class="mt-2 text-3xl font-black text-ink">{{ visibleCards.length }}</p>
          </div>
          <div class="surface p-4">
            <p class="text-xs font-bold uppercase text-slate-500">Selected</p>
            <p class="mt-2 text-3xl font-black text-palm">{{ selectedCards.length }}</p>
          </div>
          <div class="surface p-4">
            <p class="text-xs font-bold uppercase text-slate-500">Export format</p>
            <p class="mt-2 text-xl font-black text-ink">PDF batch</p>
          </div>
        </div>

        <LoadingSpinner v-if="loading" />
        <EmptyState
          v-else-if="visibleCards.length === 0"
          title="No people found"
          description="Add students or teachers first, then return here to generate cards."
          :icon="idCardOutline"
        />
        <div v-else class="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          <article
            v-for="card in visibleCards"
            :key="card.id"
            class="overflow-hidden rounded-xl border bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg"
            :class="selectedIds.includes(card.id) ? 'border-palm ring-2 ring-emerald-100' : 'border-slate-200'"
          >
            <button class="block w-full text-left" type="button" @click="toggleCard(card.id)">
              <div class="relative h-36 overflow-hidden" :class="themeHeaderClass">
                <div class="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-white/20" />
                <div class="absolute bottom-0 left-0 right-0 h-14 bg-white/10" />
                <div class="absolute left-5 top-5 flex items-center gap-3">
                  <div class="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-base font-black" :class="themeTextClass">
                    {{ schoolInitials }}
                  </div>
                  <div>
                    <p class="text-sm font-black text-white">{{ schoolName }}</p>
                    <p class="mt-1 text-xs font-semibold text-white/75">Official school ID</p>
                  </div>
                </div>
              </div>
              <div class="-mt-8 px-5 pb-5">
                <div class="relative flex items-end justify-between gap-4">
                  <div class="flex h-20 w-20 items-center justify-center rounded-2xl border-4 border-white bg-slate-100 text-xl font-black text-ink shadow-lg">
                    {{ initials(card.fullName) }}
                  </div>
                  <span class="rounded-full px-3 py-1 text-xs font-black" :class="card.role === 'Student' ? 'bg-emerald-50 text-palm' : 'bg-blue-50 text-blue-700'">
                    {{ card.role }}
                  </span>
                </div>
                <h3 class="mt-4 text-lg font-black text-ink">{{ card.fullName }}</h3>
                <p class="mt-1 text-sm font-semibold text-slate-500">{{ card.identifier }}</p>
                <p class="mt-1 text-sm font-semibold text-slate-500">{{ card.className || 'Staff member' }}</p>
                <div class="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs font-bold text-slate-500">
                  <span>{{ issueDate }}</span>
                  <span>{{ expiryDate }}</span>
                </div>
              </div>
            </button>
          </article>
        </div>
      </section>
    </section>
  </main>
</template>

<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue';
import { IonIcon } from '@ionic/vue';
import { downloadOutline, idCardOutline, sparklesOutline } from 'ionicons/icons';
import AppButton from '@/components/common/AppButton.vue';
import AppInput from '@/components/common/AppInput.vue';
import EmptyState from '@/components/common/EmptyState.vue';
import LoadingSpinner from '@/components/common/LoadingSpinner.vue';
import { useAuth } from '@/composables/useAuth';
import { useClasses } from '@/composables/useClasses';
import { useCurrentSchool } from '@/composables/useCurrentSchool';
import { useStudents } from '@/composables/useStudents';
import { useTeachers } from '@/composables/useTeachers';
import { showToast } from '@/composables/useToast';
import { downloadIdCardsPdf, type IdCardInput } from '@/services/pdfService';
import { schoolConfig } from '@/config/school';

type CardType = 'students' | 'staff' | 'both';
type CardTheme = IdCardInput['theme'];

interface CardPreview {
  id: string;
  fullName: string;
  role: 'Student' | 'Staff';
  identifier: string;
  className?: string;
}

const { session } = useAuth();
const schoolId = session.value?.schoolId;
const { school, load: loadSchool } = useCurrentSchool();
const { classes, load: loadClasses } = useClasses(schoolId);
const { students, load: loadStudents, loading: studentsLoading } = useStudents(schoolId);
const { teachers, load: loadTeachers, loading: teachersLoading } = useTeachers(schoolId);

const cardType = ref<CardType>('students');
const classFilter = ref('');
const theme = ref<CardTheme>('emerald');
const selectedIds = ref<string[]>([]);
const issueDate = ref(new Date().toISOString().slice(0, 10));
const expiryDate = ref(`${new Date().getFullYear() + 1}-07-31`);

const themes: Array<{ label: string; value: CardTheme; swatch: string }> = [
  { label: 'Emerald', value: 'emerald', swatch: 'bg-gradient-to-r from-emerald-700 to-emerald-400' },
  { label: 'Navy', value: 'navy', swatch: 'bg-gradient-to-r from-slate-950 to-emerald-500' },
  { label: 'Gold', value: 'gold', swatch: 'bg-gradient-to-r from-slate-900 to-amber-400' }
];

const loading = computed(() => studentsLoading.value || teachersLoading.value);
const schoolName = computed(() => school.value?.name || schoolConfig.name);
const schoolInitials = computed(() => initials(schoolName.value));
const schoolAddress = computed(() => school.value?.address || schoolConfig.address);
const schoolPhone = computed(() => school.value?.phone || schoolConfig.phone);
const classNameById = computed(() =>
  Object.fromEntries(classes.value.map((classRoom) => [classRoom.id, `${classRoom.name} ${classRoom.arm}`]))
);

const studentCards = computed<CardPreview[]>(() =>
  students.value
    .filter((student) => !classFilter.value || student.classId === classFilter.value)
    .map((student) => ({
      id: `student:${student.id}`,
      fullName: student.fullName,
      role: 'Student',
      identifier: student.admissionNumber,
      className: classNameById.value[student.classId] ?? 'Unassigned class'
    }))
);

const staffCards = computed<CardPreview[]>(() =>
  teachers.value.map((teacher) => ({
    id: `staff:${teacher.id}`,
    fullName: teacher.fullName,
    role: 'Staff',
    identifier: teacher.phone || teacher.email,
    className: teacher.classes.map((classId) => classNameById.value[classId]).filter(Boolean).join(', ')
  }))
);

const visibleCards = computed<CardPreview[]>(() => {
  if (cardType.value === 'students') return studentCards.value;
  if (cardType.value === 'staff') return staffCards.value;
  return [...studentCards.value, ...staffCards.value];
});

const selectedCards = computed(() => visibleCards.value.filter((card) => selectedIds.value.includes(card.id)));
const themeHeaderClass = computed(() => {
  if (theme.value === 'navy') return 'bg-[#0b1729]';
  if (theme.value === 'gold') return 'bg-gradient-to-br from-[#14213d] to-[#fbbf24]';
  return 'bg-gradient-to-br from-[#0f766e] to-[#22c55e]';
});
const themeTextClass = computed(() => (theme.value === 'gold' ? 'text-amber-600' : 'text-palm'));

onMounted(async () => {
  await Promise.all([loadSchool(schoolId), loadClasses(), loadStudents(), loadTeachers()]);
  selectAll();
});

watch([visibleCards, cardType, classFilter], () => {
  selectedIds.value = selectedIds.value.filter((id) => visibleCards.value.some((card) => card.id === id));
});

function initials(name: string) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();
}

function selectAll() {
  selectedIds.value = visibleCards.value.map((card) => card.id);
}

function toggleCard(cardId: string) {
  selectedIds.value = selectedIds.value.includes(cardId)
    ? selectedIds.value.filter((id) => id !== cardId)
    : [...selectedIds.value, cardId];
}

async function handleDownload() {
  if (selectedCards.value.length === 0) {
    showToast('Select at least one card.', 'warning');
    return;
  }

  await downloadIdCardsPdf(
    selectedCards.value.map((card) => ({
      schoolName: schoolName.value,
      schoolAddress: schoolAddress.value,
      schoolPhone: schoolPhone.value,
      fullName: card.fullName,
      role: card.role,
      identifier: card.identifier,
      className: card.className,
      issueDate: issueDate.value,
      expiryDate: expiryDate.value,
      theme: theme.value
    })),
    `${schoolName.value.toLowerCase().replaceAll(' ', '-')}-id-cards.pdf`
  );
}
</script>
