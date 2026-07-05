<template>
  <main class="page-shell space-y-6">
    <header>
      <h1 class="text-2xl font-black tracking-tight text-ink sm:text-3xl">Hello, Mrs. Bakare</h1>
      <p class="mt-1 text-sm font-medium text-slate-600">Snapshot of your children's progress and outstanding items.</p>
    </header>

    <section class="grid gap-4 xl:grid-cols-2">
      <RouterLink
        v-for="child in children"
        :key="child.admissionNo"
        to="/parent/children"
        class="surface block p-5 hover:bg-slate-50"
      >
        <div class="flex items-center justify-between gap-4">
          <div class="flex items-center gap-4">
            <span class="grid h-14 w-14 place-items-center rounded-full bg-[#155a4c] text-lg font-black text-white">
              {{ child.initials }}
            </span>
            <div>
              <p class="text-lg font-black text-ink">{{ child.name }}</p>
              <p class="text-sm text-slate-500">{{ child.className }} - Adm. {{ child.admissionNo }}</p>
            </div>
          </div>
          <IonIcon :icon="chevronForwardOutline" class="h-5 w-5 text-slate-400" />
        </div>

        <div class="mt-4 grid grid-cols-3 gap-2">
          <div class="rounded bg-slate-50 p-3">
            <p class="text-xs text-slate-500">Attendance</p>
            <p class="text-lg font-black text-palm">{{ child.attendance }}</p>
          </div>
          <div class="rounded bg-slate-50 p-3">
            <p class="text-xs text-slate-500">Term avg</p>
            <p class="text-lg font-black text-ink">{{ child.average }}</p>
          </div>
          <div class="rounded bg-slate-50 p-3">
            <p class="text-xs text-slate-500">Fees</p>
            <p class="whitespace-nowrap text-base font-black sm:text-lg" :class="child.fees === 0 ? 'text-palm' : 'text-red-600'">
              {{ formatMoney(child.fees) }}
            </p>
          </div>
        </div>
      </RouterLink>
    </section>

    <section class="grid gap-4 xl:grid-cols-3">
      <article class="surface p-5">
        <h2 class="flex items-center gap-2 text-base font-bold text-ink">
          <IonIcon :icon="cardOutline" class="h-5 w-5" />
          Next fee due
        </h2>
        <p class="mt-5 text-3xl font-black text-ink">{{ formatMoney(100000) }}</p>
        <p class="text-sm text-slate-500">Balance - Tunde Bakare - Due 20 Jul</p>
        <RouterLink class="mt-4 inline-flex text-sm font-bold text-ink" to="/parent/fees">Pay now -></RouterLink>
      </article>

      <article class="surface p-5">
        <h2 class="flex items-center gap-2 text-base font-bold text-ink">
          <IonIcon :icon="schoolOutline" class="h-5 w-5" />
          Latest result
        </h2>
        <p class="mt-5 text-3xl font-black text-ink">B+</p>
        <p class="text-sm text-slate-500">Mid-term - SS1B - 4th of 30</p>
      </article>

      <article class="surface p-5">
        <h2 class="flex items-center gap-2 text-base font-bold text-ink">
          <IonIcon :icon="happyOutline" class="h-5 w-5" />
          Announcements
        </h2>
        <div class="mt-4 space-y-3">
          <div v-for="message in announcements" :key="message.title">
            <p class="font-bold text-ink">{{ message.title }}</p>
            <p class="truncate text-sm text-slate-600">{{ message.body }}</p>
          </div>
        </div>
      </article>
    </section>
  </main>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router';
import { IonIcon } from '@ionic/vue';
import { cardOutline, chevronForwardOutline, happyOutline, schoolOutline } from 'ionicons/icons';
import { formatMoney } from '@/utils/formatMoney';

const children = [
  {
    initials: 'AO',
    name: 'Adaeze Okonkwo',
    className: 'JSS2 A',
    admissionNo: 'STU001',
    attendance: '95%',
    average: '78%',
    fees: 0
  },
  {
    initials: 'TB',
    name: 'Tunde Bakare',
    className: 'SS1 B',
    admissionNo: 'STU002',
    attendance: '92%',
    average: '74%',
    fees: 100000
  }
];

const announcements = [
  {
    title: 'PTA meeting rescheduled',
    body: 'The PTA meeting is now on Saturday, 12 July at 10:00 AM.'
  },
  {
    title: 'Mid-term break',
    body: 'School closes on Friday 18 July and resumes on Monday 28 July.'
  },
  {
    title: 'Fee reminder - 2nd Term',
    body: 'Kindly complete outstanding fees before end of week.'
  }
];
</script>
