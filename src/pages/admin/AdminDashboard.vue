<template>
  <main class="page-shell space-y-6">
    <header class="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0b1729] via-[#123154] to-[#0f766e] p-5 text-white shadow-xl shadow-slate-900/10 sm:p-6">
      <div class="absolute right-[-4rem] top-[-5rem] h-48 w-48 rounded-full bg-white/10" />
      <div class="absolute bottom-[-6rem] right-32 h-48 w-48 rounded-full border-[28px] border-white/10" />
      <div class="relative flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p class="text-xs font-black uppercase text-emerald-200">School command center</p>
          <h1 class="mt-2 text-2xl font-black tracking-tight text-white sm:text-3xl">Good morning, Ada</h1>
          <p class="mt-2 text-sm font-semibold text-emerald-50/90">
            Here's what's happening across Crescent Heights Academy today.
          </p>
        </div>
        <div class="flex flex-wrap gap-2">
          <RouterLink class="console-button bg-white/95 text-ink shadow-lg shadow-slate-950/10" to="/admin/notifications">
            Broadcast
          </RouterLink>
          <RouterLink class="console-button bg-[#22c55e] text-white shadow-lg shadow-emerald-950/20" to="/admin/students">
            + New student
          </RouterLink>
        </div>
      </div>
    </header>

    <section class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <article class="metric-card bg-ink text-white">
        <div class="metric-icon bg-white/10">
          <IonIcon :icon="schoolOutline" />
        </div>
        <p class="metric-label text-slate-300">Enrolled</p>
        <p class="metric-value">434</p>
        <p class="metric-trend text-white">Up +18 this term</p>
      </article>

      <article class="metric-card bg-white text-ink">
        <div class="metric-icon bg-slate-100 text-ink">
          <IonIcon :icon="clipboardOutline" />
        </div>
        <p class="metric-label text-slate-500">Attendance today</p>
        <p class="metric-value">94.2%</p>
        <p class="metric-trend text-palm">Up +1.1%</p>
      </article>

      <article class="metric-card bg-palm text-white">
        <div class="metric-icon bg-white/10">
          <IonIcon :icon="walletOutline" />
        </div>
        <p class="metric-label text-emerald-100">Fees collected</p>
        <p class="metric-value">{{ formatMoney(6920000) }}</p>
        <p class="metric-trend text-white">Up +840k vs last wk</p>
      </article>

      <article class="metric-card bg-gold text-ink">
        <div class="metric-icon bg-white/15">
          <IonIcon :icon="cardOutline" />
        </div>
        <p class="metric-label text-white">Outstanding</p>
        <p class="metric-value">{{ formatMoney(2140000) }}</p>
        <p class="metric-trend text-white">Down -210k</p>
      </article>
    </section>

    <section class="grid gap-4 xl:grid-cols-[2fr_1fr]">
      <article class="surface p-5">
        <div class="flex items-start justify-between gap-4">
          <div>
            <h2 class="text-base font-black text-ink">Attendance this week</h2>
            <p class="text-sm text-slate-500">Present vs absent, all classes</p>
          </div>
          <div class="flex gap-3 text-xs font-semibold text-slate-700">
            <span class="flex items-center gap-1"><i class="h-2 w-2 rounded-full bg-palm" />Present</span>
            <span class="flex items-center gap-1"><i class="h-2 w-2 rounded-full bg-red-400" />Absent</span>
          </div>
        </div>
        <div class="mt-6 h-64 overflow-hidden">
          <div class="grid h-full grid-cols-[3rem_1fr] gap-3">
            <div class="flex flex-col justify-between text-xs font-medium text-slate-500">
              <span>600</span>
              <span>450</span>
              <span>300</span>
              <span>150</span>
              <span>0</span>
            </div>
            <div class="relative grid grid-cols-5 items-end gap-7 border-b border-slate-200">
              <div class="absolute inset-x-0 top-0 border-t border-dashed border-slate-200" />
              <div class="absolute inset-x-0 top-1/4 border-t border-dashed border-slate-200" />
              <div class="absolute inset-x-0 top-1/2 border-t border-dashed border-slate-200" />
              <div class="absolute inset-x-0 top-3/4 border-t border-dashed border-slate-200" />
              <div v-for="day in attendanceDays" :key="day.label" class="relative z-10 flex h-full flex-col justify-end gap-2">
                <div class="flex h-[88%] items-end gap-1.5">
                  <span class="w-full rounded-t bg-palm" :style="{ height: `${day.present}%` }" />
                  <span class="w-full rounded-t bg-red-400" :style="{ height: `${day.absent}%` }" />
                </div>
                <p class="pb-2 text-center text-xs font-medium text-slate-500">{{ day.label }}</p>
              </div>
            </div>
          </div>
        </div>
      </article>

      <article class="surface p-5">
        <div class="flex items-start justify-between">
          <h2 class="text-base font-black text-ink">Fee collection</h2>
          <p class="text-xs font-medium text-slate-500">This term (NGN M)</p>
        </div>
        <div class="mt-5 h-44">
          <svg viewBox="0 0 320 160" class="h-full w-full" role="img" aria-label="Fee collection trend">
            <polyline points="8,136 66,118 124,92 182,66 240,50 310,26" fill="none" stroke="#27845a" stroke-width="4" />
            <g fill="#27845a">
              <circle cx="8" cy="136" r="5" />
              <circle cx="66" cy="118" r="5" />
              <circle cx="124" cy="92" r="5" />
              <circle cx="182" cy="66" r="5" />
              <circle cx="240" cy="50" r="5" />
              <circle cx="310" cy="26" r="5" />
            </g>
            <g fill="#64748b" font-size="13" font-weight="600">
              <text x="2" y="156">W1</text>
              <text x="60" y="156">W2</text>
              <text x="118" y="156">W3</text>
              <text x="176" y="156">W4</text>
              <text x="234" y="156">W5</text>
              <text x="292" y="156">W6</text>
            </g>
          </svg>
        </div>
        <div class="mt-5 grid grid-cols-2 border-t border-slate-200 pt-4">
          <div>
            <p class="text-xs font-medium text-slate-500">Boys</p>
            <p class="text-xl font-black text-ink">218</p>
          </div>
          <div>
            <p class="text-xs font-medium text-slate-500">Girls</p>
            <p class="text-xl font-black text-ink">216</p>
          </div>
        </div>
      </article>
    </section>

    <section class="grid gap-4 xl:grid-cols-2">
      <article class="surface p-5">
        <div class="flex items-center justify-between">
          <h2 class="text-base font-black text-ink">Upcoming exams</h2>
          <RouterLink class="text-sm font-black text-palm" to="/admin/exams">View all</RouterLink>
        </div>
        <div class="mt-5 space-y-4">
          <div v-for="exam in exams" :key="exam.title" class="flex items-center justify-between gap-4">
            <div class="flex items-center gap-3">
              <div class="rounded-md bg-amber-50 px-3 py-2 text-center text-xs font-black leading-tight text-gold">
                <span class="block">{{ exam.month }}</span>
                <span class="text-base">{{ exam.day }}</span>
              </div>
              <div>
                <p class="font-bold text-ink">{{ exam.title }}</p>
                <p class="text-sm text-slate-500">{{ exam.scope }}</p>
              </div>
            </div>
            <RouterLink class="font-bold text-ink" to="/admin/exams">Manage</RouterLink>
          </div>
        </div>
      </article>

      <article class="surface p-5">
        <div class="flex items-center justify-between">
          <h2 class="flex items-center gap-2 text-base font-black text-ink">
            <IonIcon :icon="notificationsOutline" class="h-5 w-5" />
            Recent announcements
          </h2>
          <RouterLink class="text-sm font-black text-palm" to="/admin/notifications">Compose</RouterLink>
        </div>
        <div class="mt-5 divide-y divide-slate-200">
          <div v-for="message in announcements" :key="message.title" class="flex gap-3 py-4 first:pt-0 last:pb-0">
            <span class="mt-2 h-2 w-2 shrink-0 rounded-full" :class="message.dot" />
            <div>
              <p class="font-bold text-ink">{{ message.title }}</p>
              <p class="text-sm text-slate-600">{{ message.body }}</p>
              <p class="mt-1 text-xs font-medium text-slate-500">{{ message.meta }}</p>
            </div>
          </div>
        </div>
      </article>
    </section>
  </main>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router';
import { IonIcon } from '@ionic/vue';
import {
  cardOutline,
  clipboardOutline,
  notificationsOutline,
  schoolOutline,
  walletOutline
} from 'ionicons/icons';
import { formatMoney } from '@/utils/formatMoney';

const attendanceDays = [
  { label: 'Mon', present: 68, absent: 10 },
  { label: 'Tue', present: 69, absent: 8 },
  { label: 'Wed', present: 67, absent: 13 },
  { label: 'Thu', present: 70, absent: 7 },
  { label: 'Fri', present: 65, absent: 15 }
];

const exams = [
  { month: 'Mon', day: '14', title: 'Mid-term Assessment', scope: 'JSS1-JSS3' },
  { month: 'Mon', day: '4', title: '1st Term Exam', scope: 'All classes' },
  { month: 'Mon', day: '18', title: 'Mock WAEC', scope: 'SS3 only' }
];

const announcements = [
  {
    title: 'PTA meeting rescheduled',
    body: 'The PTA meeting is now on Saturday, 12 July at 10:00 AM.',
    meta: 'All parents - In-app - SMS - 2h ago',
    dot: 'bg-gold'
  },
  {
    title: 'Mid-term break',
    body: 'School closes on Friday 18 July and resumes on Monday 28 July.',
    meta: 'All - In-app - Email - 1d ago',
    dot: 'bg-slate-200'
  },
  {
    title: 'Fee reminder - 2nd Term',
    body: 'Kindly complete outstanding fees before end of week.',
    meta: 'Owing parents - SMS - 3d ago',
    dot: 'bg-slate-200'
  }
];
</script>

<style scoped>
.console-button {
  display: inline-flex;
  min-height: 2.75rem;
  align-items: center;
  justify-content: center;
  border-radius: 0.75rem;
  padding: 0 1rem;
  font-size: 0.875rem;
  font-weight: 900;
  transition: transform 150ms ease, opacity 150ms ease;
}

.console-button:hover {
  transform: translateY(-1px);
}

.metric-card {
  position: relative;
  min-height: 9.375rem;
  overflow: hidden;
  border-radius: 1rem;
  border: 1px solid rgb(226 232 240);
  padding: 1.5rem 1.25rem;
  box-shadow: 0 12px 28px rgb(15 23 42 / 0.06);
  transition: transform 150ms ease, box-shadow 150ms ease;
}

.metric-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 18px 36px rgb(15 23 42 / 0.1);
}

.metric-icon {
  position: absolute;
  right: 1.25rem;
  top: 1.25rem;
  display: grid;
  height: 2rem;
  width: 2rem;
  place-items: center;
  border-radius: 0.625rem;
}

.metric-label {
  max-width: 8rem;
  font-size: 0.75rem;
  font-weight: 900;
  line-height: 1.2;
  text-transform: uppercase;
}

.metric-value {
  margin-top: 1.5rem;
  font-size: clamp(1.75rem, 2.8vw, 2.25rem);
  font-weight: 900;
  letter-spacing: 0;
  line-height: 1;
  white-space: nowrap;
}

.metric-trend {
  margin-top: 1rem;
  font-size: 0.75rem;
  font-weight: 800;
}
</style>
