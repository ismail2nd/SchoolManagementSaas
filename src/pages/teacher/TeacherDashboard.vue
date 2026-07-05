<template>
  <main class="page-shell space-y-6">
    <header>
      <h1 class="text-2xl font-black tracking-tight text-ink sm:text-3xl">Welcome, Mr. Umeh</h1>
      <p class="mt-1 text-sm font-medium text-slate-600">Your classes and pending tasks for today.</p>
    </header>

    <section class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <article class="metric-card bg-ink text-white">
        <IonIcon :icon="peopleOutline" class="metric-icon bg-white/10" />
        <p class="metric-label text-slate-300">Classes today</p>
        <p class="metric-value">4</p>
      </article>
      <article class="metric-card bg-gold text-ink">
        <IonIcon :icon="timeOutline" class="metric-icon bg-white/15" />
        <p class="metric-label text-white">Attendance pending</p>
        <p class="metric-value">2</p>
      </article>
      <article class="metric-card bg-white text-ink">
        <IonIcon :icon="documentTextOutline" class="metric-icon bg-slate-100" />
        <p class="metric-label text-slate-500">Results to submit</p>
        <p class="metric-value">1</p>
      </article>
      <article class="metric-card bg-white text-ink">
        <IonIcon :icon="chatboxOutline" class="metric-icon bg-slate-100" />
        <p class="metric-label text-slate-500">Parent messages</p>
        <p class="metric-value">3</p>
      </article>
    </section>

    <section class="grid gap-4 xl:grid-cols-[1fr_1fr]">
      <article class="surface p-5">
        <h2 class="text-base font-bold text-ink">Today's schedule</h2>
        <div class="mt-5 space-y-6">
          <div v-for="item in schedule" :key="item.time" class="relative flex gap-5">
            <div class="flex flex-col items-center">
              <span class="mt-1 h-3 w-3 rounded-full bg-ink" />
              <span class="mt-1 h-12 w-px bg-slate-200 last:hidden" />
            </div>
            <div>
              <p class="text-sm font-medium text-slate-500">{{ item.time }}</p>
              <p class="font-bold text-ink">{{ item.subject }} - {{ item.className }}</p>
              <p class="text-sm text-slate-500">{{ item.room }}</p>
            </div>
          </div>
        </div>
      </article>

      <article class="surface p-5">
        <h2 class="text-base font-bold text-ink">My classes</h2>
        <div class="mt-5 grid gap-3 sm:grid-cols-2">
          <div v-for="item in classes" :key="item.name" class="rounded-md border border-slate-200 p-4">
            <p class="text-xl font-black text-ink">{{ item.name }}</p>
            <p class="text-sm text-slate-500">{{ item.students }} students</p>
            <div class="mt-4 flex gap-5 text-sm font-bold text-ink">
              <RouterLink to="/teacher/attendance">Attendance</RouterLink>
              <RouterLink to="/teacher/results">Results</RouterLink>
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
import { chatboxOutline, documentTextOutline, peopleOutline, timeOutline } from 'ionicons/icons';

const schedule = [
  { time: '08:00 - 08:40', subject: 'Mathematics', className: 'SS2 A', room: 'Room 12' },
  { time: '09:20 - 10:00', subject: 'Further Maths', className: 'SS1 B', room: 'Room 8' },
  { time: '11:00 - 11:40', subject: 'Mathematics', className: 'JSS2 A', room: 'Room 4' },
  { time: '13:20 - 14:00', subject: 'Mathematics', className: 'SS3 A', room: 'Room 12' }
];

const classes = [
  { name: 'JSS1', students: 84 },
  { name: 'JSS2', students: 57 },
  { name: 'JSS3', students: 60 },
  { name: 'SS1', students: 52 }
];
</script>

<style scoped>
.metric-card {
  position: relative;
  min-height: 8.5rem;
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
  max-width: 8rem;
  font-size: 0.75rem;
  font-weight: 900;
  text-transform: uppercase;
}

.metric-value {
  margin-top: 1.75rem;
  font-size: 2rem;
  font-weight: 900;
  line-height: 1;
}
</style>
