<template>
  <main class="page-shell space-y-6">
    <header>
      <h1 class="text-2xl font-black tracking-tight text-ink sm:text-3xl">Hi, Adaeze</h1>
      <p class="mt-1 text-sm font-medium text-slate-600">Here's your day at a glance.</p>
    </header>

    <section class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <article class="metric-card bg-palm text-white">
        <IonIcon :icon="clipboardOutline" class="metric-icon bg-white/10" />
        <p class="metric-label text-emerald-100">Attendance</p>
        <p class="metric-value">96%</p>
      </article>
      <article class="metric-card bg-ink text-white">
        <IonIcon :icon="trendingUpOutline" class="metric-icon bg-white/10" />
        <p class="metric-label text-slate-300">Term average</p>
        <p class="metric-value">82.4</p>
        <p class="metric-trend">Up +3.2</p>
      </article>
      <article class="metric-card bg-gold text-ink">
        <p class="metric-label text-white">Class position</p>
        <p class="metric-value">3rd</p>
        <p class="mt-4 text-right text-sm font-semibold text-white">of 32</p>
      </article>
      <article class="metric-card bg-white text-ink">
        <IonIcon :icon="bookOutline" class="metric-icon bg-slate-100" />
        <p class="metric-label text-slate-500">Subjects</p>
        <p class="metric-value">9</p>
      </article>
    </section>

    <section class="grid gap-4 xl:grid-cols-[2fr_1fr]">
      <article class="surface p-5">
        <div class="flex items-center justify-between">
          <h2 class="flex items-center gap-2 text-base font-bold text-ink">
            <IonIcon :icon="calendarOutline" class="h-5 w-5" />
            Today's timetable
          </h2>
          <p class="text-sm text-slate-500">Wed, 3 Jul</p>
        </div>
        <div class="mt-6 space-y-6">
          <div v-for="item in timetable" :key="item.time" class="flex items-center gap-4">
            <span class="rounded bg-slate-100 px-3 py-2 text-lg font-black text-ink">{{ item.time }}</span>
            <div>
              <p class="font-bold text-ink">{{ item.subject }}</p>
              <p class="text-sm text-slate-500">{{ item.teacher }} - {{ item.room }}</p>
            </div>
          </div>
        </div>
      </article>

      <article class="surface p-5">
        <h2 class="text-base font-bold text-ink">Latest results</h2>
        <div class="mt-5 divide-y divide-slate-200">
          <div v-for="result in results" :key="result.subject" class="flex items-center justify-between py-3 first:pt-0">
            <p class="font-medium text-ink">{{ result.subject }}</p>
            <div class="flex items-center gap-2">
              <span class="font-semibold text-slate-600">{{ result.score }}</span>
              <span class="rounded bg-emerald-50 px-2 py-1 text-xs font-black text-palm">{{ result.grade }}</span>
            </div>
          </div>
        </div>
      </article>
    </section>

    <section class="surface p-5">
      <h2 class="text-base font-bold text-ink">Announcements</h2>
      <div class="mt-4 grid gap-3 xl:grid-cols-3">
        <article v-for="message in announcements" :key="message.title" class="rounded-md border border-slate-200 p-4">
          <p class="font-bold text-ink">{{ message.title }}</p>
          <p class="mt-1 text-sm text-slate-600">{{ message.body }}</p>
          <p class="mt-3 text-xs font-semibold text-slate-500">{{ message.time }}</p>
        </article>
      </div>
    </section>
  </main>
</template>

<script setup lang="ts">
import { IonIcon } from '@ionic/vue';
import { bookOutline, calendarOutline, clipboardOutline, trendingUpOutline } from 'ionicons/icons';

const timetable = [
  { time: '08:00', subject: 'Mathematics', teacher: 'Mr. Umeh', room: 'Rm 12' },
  { time: '09:20', subject: 'English', teacher: 'Mrs. Bello', room: 'Rm 4' },
  { time: '11:00', subject: 'Physics', teacher: 'Mr. Ojo', room: 'Lab 1' },
  { time: '13:20', subject: 'Civic Ed.', teacher: 'Mr. Adeoye', room: 'Rm 7' }
];

const results = [
  { subject: 'Mathematics', score: '90%', grade: 'A' },
  { subject: 'English Language', score: '79%', grade: 'B' },
  { subject: 'Physics', score: '79%', grade: 'B' },
  { subject: 'Chemistry', score: '83%', grade: 'A' },
  { subject: 'Biology', score: '72%', grade: 'B' }
];

const announcements = [
  {
    title: 'PTA meeting rescheduled',
    body: 'The PTA meeting is now on Saturday, 12 July at 10:00 AM.',
    time: '2h ago'
  },
  {
    title: 'Mid-term break',
    body: 'School closes on Friday 18 July and resumes on Monday 28 July.',
    time: '1d ago'
  },
  {
    title: 'Fee reminder - 2nd Term',
    body: 'Kindly complete outstanding fees before end of week.',
    time: '3d ago'
  }
];
</script>

<style scoped>
.metric-card {
  position: relative;
  min-height: 9.375rem;
  border-radius: 0.5rem;
  border: 1px solid rgb(226 232 240);
  padding: 1.5rem 1.25rem;
  box-shadow: 0 1px 2px rgb(15 23 42 / 0.06);
}

.metric-icon {
  position: absolute;
  right: 1.25rem;
  top: 1.25rem;
  display: grid;
  height: 2rem;
  width: 2rem;
  place-items: center;
  border-radius: 0.375rem;
}

.metric-label {
  font-size: 0.75rem;
  font-weight: 900;
  text-transform: uppercase;
}

.metric-value {
  margin-top: 1.75rem;
  font-size: clamp(1.875rem, 3vw, 2.25rem);
  font-weight: 900;
  line-height: 1;
}

.metric-trend {
  margin-top: 1rem;
  font-size: 0.75rem;
  font-weight: 800;
}
</style>
