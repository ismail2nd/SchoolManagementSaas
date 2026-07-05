<template>
  <IonPage>
    <IonContent>
      <main class="min-h-screen bg-white text-ink">
        <header class="sticky top-0 z-30 border-b border-emerald-900/10 bg-white/95 backdrop-blur">
          <div class="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4">
            <RouterLink to="/" class="flex items-center gap-3">
              <div class="flex h-11 w-11 items-center justify-center rounded-lg bg-palm text-sm font-black text-white">
                {{ schoolConfig.initials }}
              </div>
              <div>
                <p class="text-base font-black">{{ schoolConfig.name }}</p>
                <p class="text-xs font-bold uppercase tracking-wide text-slate-500">School management SaaS</p>
              </div>
            </RouterLink>

            <nav class="hidden items-center gap-7 text-sm font-bold text-slate-600 md:flex">
              <a href="#about">About</a>
              <a href="#modules">Modules</a>
              <a href="#portal">Portal</a>
              <a href="#contact">Contact</a>
            </nav>

            <div class="flex items-center gap-2">
              <RouterLink
                to="/auth/register-school"
                class="hidden min-h-10 items-center justify-center rounded-full bg-palm px-5 text-sm font-black text-white shadow-sm hover:bg-emerald-700 sm:inline-flex"
              >
                Register school
              </RouterLink>
              <RouterLink
                to="/auth/login"
                class="inline-flex min-h-10 items-center justify-center rounded-full bg-ink px-5 text-sm font-black text-white shadow-sm hover:bg-slate-800"
              >
                Login
              </RouterLink>
            </div>
          </div>
        </header>

        <section class="relative overflow-hidden bg-[#062015] text-white">
          <div class="absolute inset-0">
            <img :src="schoolConfig.heroImage" alt="Students learning together" class="h-full w-full object-cover opacity-35">
            <div class="absolute inset-0 bg-gradient-to-r from-[#04150f] via-[#06351f]/95 to-[#07331f]/70" />
          </div>

          <div class="relative mx-auto grid min-h-[640px] max-w-7xl items-center gap-10 px-5 py-16 lg:grid-cols-[1.05fr_0.95fr]">
            <div class="max-w-3xl">
              <p class="inline-flex rounded-full bg-white/10 px-4 py-2 text-xs font-black uppercase tracking-wide text-emerald-100 ring-1 ring-white/15">
                Multi-school SaaS for Nigerian private schools
              </p>
              <h1 class="mt-7 text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">
                Grow your school operations with one secure management platform.
              </h1>
              <p class="mt-5 max-w-2xl text-lg font-medium leading-8 text-emerald-50">
                {{ schoolConfig.tagline }} Each school gets its own approved portal, isolated data, and role-based dashboards.
              </p>
              <div class="mt-8 flex flex-col gap-3 sm:flex-row">
                <RouterLink
                  to="/auth/register-school"
                  class="inline-flex min-h-12 items-center justify-center rounded-full bg-emerald-400 px-7 text-sm font-black text-emerald-950 shadow-lg shadow-emerald-950/20 hover:bg-emerald-300"
                >
                  Register your school
                </RouterLink>
                <RouterLink
                  to="/auth/login"
                  class="inline-flex min-h-12 items-center justify-center rounded-full border border-white/25 px-7 text-sm font-black text-white hover:bg-white/10"
                >
                  Existing school login
                </RouterLink>
              </div>
            </div>

            <div class="hidden lg:block">
              <div class="rounded-lg border border-white/15 bg-white/10 p-4 shadow-2xl backdrop-blur">
                <img :src="schoolConfig.heroImage" alt="School portal preview" class="aspect-[4/3] w-full rounded-lg object-cover">
                <div class="mt-4 grid grid-cols-3 gap-3 text-center">
                  <div class="rounded-lg bg-white p-4 text-ink">
                    <p class="text-2xl font-black">24/7</p>
                    <p class="mt-1 text-xs font-bold text-slate-500">Portal access</p>
                  </div>
                  <div class="rounded-lg bg-white p-4 text-ink">
                    <p class="text-2xl font-black">6</p>
                    <p class="mt-1 text-xs font-bold text-slate-500">Role portals</p>
                  </div>
                  <div class="rounded-lg bg-white p-4 text-ink">
                    <p class="text-2xl font-black">100%</p>
                    <p class="mt-1 text-xs font-bold text-slate-500">Tenant isolation</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="about" class="bg-emerald-50/70 py-10">
          <div class="mx-auto grid max-w-7xl gap-4 px-5 md:grid-cols-3">
            <article v-for="item in highlights" :key="item.title" class="rounded-lg border border-emerald-100 bg-white p-5 shadow-sm">
              <p class="text-sm font-black text-palm">{{ item.title }}</p>
              <p class="mt-2 text-sm leading-6 text-slate-600">{{ item.text }}</p>
            </article>
          </div>
        </section>

        <section id="modules" class="mx-auto grid max-w-7xl gap-10 px-5 py-16 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p class="text-xs font-black uppercase tracking-wide text-palm">Why schools use it</p>
            <h2 class="mt-3 text-3xl font-black leading-tight">A polished school website plus a serious operations console.</h2>
            <p class="mt-4 text-slate-600">
              {{ schoolConfig.description }} New schools register, wait for Super Admin approval, then manage their own staff, students, parents, fees, and results.
            </p>
          </div>
          <div class="grid gap-4 sm:grid-cols-2">
            <article v-for="item in portalModules" :key="item.title" class="rounded-lg border border-slate-200 p-5">
              <p class="text-base font-black">{{ item.title }}</p>
              <p class="mt-2 text-sm leading-6 text-slate-600">{{ item.text }}</p>
            </article>
          </div>
        </section>

        <section id="portal" class="bg-[#071528] py-16 text-white">
          <div class="mx-auto flex max-w-7xl flex-col gap-6 px-5 md:flex-row md:items-center md:justify-between">
            <div>
              <p class="text-xs font-black uppercase tracking-wide text-emerald-200">Secure onboarding</p>
              <h2 class="mt-3 text-3xl font-black">Every approved school gets its own secure portal.</h2>
            </div>
            <RouterLink
              to="/auth/register-school"
              class="inline-flex min-h-12 items-center justify-center rounded-full bg-emerald-400 px-7 text-sm font-black text-emerald-950 hover:bg-emerald-300"
            >
              Start school registration
            </RouterLink>
          </div>
        </section>

        <footer id="contact" class="border-t border-slate-200 bg-white">
          <div class="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-8 text-sm text-slate-600 md:flex-row md:items-center md:justify-between">
            <p class="font-bold text-ink">{{ schoolConfig.name }}</p>
            <p>{{ schoolConfig.address }} - {{ schoolConfig.phone }} - {{ schoolConfig.email }}</p>
          </div>
        </footer>
      </main>
    </IonContent>
  </IonPage>
</template>

<script setup lang="ts">
import { IonContent, IonPage } from '@ionic/vue';
import { RouterLink } from 'vue-router';
import { schoolConfig } from '@/config/school';

const highlights = [
  {
    title: 'School onboarding',
    text: 'Schools register online and wait for Super Admin approval before their dashboard becomes active.'
  },
  {
    title: 'Tenant isolation',
    text: 'Each school keeps its users, students, fees, classes, and records separated by schoolId.'
  },
  {
    title: 'Role portals',
    text: 'Admins, accountants, teachers, parents, and students get the right tools for their daily work.'
  }
];

const portalModules = [
  {
    title: 'Admin dashboard',
    text: 'Manage school operations, users, classes, attendance, notifications, fees, and reports.'
  },
  {
    title: 'Teacher workspace',
    text: 'Handle class attendance, results entry, assigned subjects, and daily teaching activity.'
  },
  {
    title: 'Parent portal',
    text: 'Parents can monitor children, payments, results, and announcements in one account.'
  },
  {
    title: 'Student portal',
    text: 'Students can view attendance, results, schedules, and school notices from their dashboard.'
  }
];
</script>
