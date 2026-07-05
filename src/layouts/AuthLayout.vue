<template>
  <IonPage>
    <IonContent>
      <main class="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#dff8ec] px-4 py-8 text-ink sm:px-6">
        <div class="absolute right-[-9rem] top-[-10rem] h-[24rem] w-[24rem] rounded-full bg-[#24ad8c]" />
        <div class="absolute bottom-[-13rem] left-[-12rem] h-[30rem] w-[30rem] rounded-full bg-[#24ad8c]" />
        <div class="absolute left-[-5rem] top-[34%] h-40 w-[22rem] rotate-[-9deg] rounded-[999px] bg-[#22a889]" />

        <section class="relative grid w-full max-w-6xl overflow-hidden rounded-xl border border-white/80 bg-white p-3 shadow-2xl shadow-emerald-950/12 lg:grid-cols-[1fr_0.86fr]">
          <aside class="relative hidden min-h-[37rem] overflow-hidden rounded-lg bg-[#d8fae8] px-12 py-10 lg:flex lg:flex-col lg:items-center lg:justify-center">
            <div class="absolute left-0 top-0 h-56 w-full bg-gradient-to-br from-[#98dd5c] via-[#26b78f] to-[#08a888]" />
            <img
              :src="educationOverlay"
              alt=""
              class="absolute inset-x-8 top-8 h-52 rounded-lg object-cover opacity-55 mix-blend-soft-light"
            >
            <div class="absolute left-[-2rem] top-[-4rem] h-44 w-56 rotate-12 rounded-[48%] bg-[#d8fae8]" />
            <div class="absolute left-[21%] top-20 h-36 w-72 -rotate-12 rounded-[50%] bg-[#d8fae8]" />
            <div class="absolute right-[16%] top-[13%] h-32 w-32 rotate-45 rounded-[38%] bg-[#d8fae8]" />
            <img
              :src="educationOverlay"
              alt=""
              class="absolute left-8 top-[4.35rem] z-10 h-44 w-72 rotate-[-7deg] rounded-[42%] border-[7px] border-white/80 object-cover opacity-95 shadow-2xl shadow-emerald-900/20"
            >

            <div class="absolute left-8 top-8 flex h-10 w-10 items-center justify-center rounded-full bg-white/70 text-sm font-black text-[#0d8d76] shadow-sm">
              {{ schoolConfig.initials }}
            </div>

            <div class="relative mt-48 text-center">
              <h1 class="text-3xl font-black text-ink">Welcome to {{ schoolConfig.name }}!</h1>
              <p class="mx-auto mt-3 max-w-xs text-sm font-semibold leading-6 text-slate-500">
                Manage schools, approvals, fees, classes, results, and portals from one secure console.
              </p>
            </div>

            <div class="relative mt-9 h-36 w-full max-w-sm">
              <img
                :src="avatarStudents"
                alt=""
                class="absolute left-3 top-10 z-10 h-16 w-16 rounded-full border-[6px] border-white object-cover shadow-xl shadow-emerald-900/20"
              >
              <img
                :src="avatarTeacher"
                alt=""
                class="absolute left-[42%] top-0 z-10 h-16 w-16 rounded-full border-[6px] border-white object-cover shadow-xl shadow-emerald-900/20"
              >
              <img
                :src="avatarAdmin"
                alt=""
                class="absolute right-5 top-11 z-10 h-16 w-16 rounded-full border-[6px] border-white object-cover shadow-xl shadow-emerald-900/20"
              >
              <img
                :src="avatarParents"
                alt=""
                class="absolute bottom-0 left-[48%] z-10 h-14 w-14 rounded-full border-[6px] border-white object-cover shadow-xl shadow-emerald-900/20"
              >
            </div>

            <div class="relative mt-4 flex items-center justify-center gap-2">
              <span class="h-2 w-5 rounded-full bg-[#20b28f]" />
              <span class="h-2 w-2 rounded-full bg-emerald-200" />
              <span class="h-2 w-2 rounded-full bg-emerald-200" />
            </div>
          </aside>

          <div class="flex min-h-[34rem] items-center justify-center px-5 py-9 sm:px-8 lg:px-12">
            <div class="w-full max-w-[25rem]">
              <slot />
            </div>
          </div>
        </section>
      </main>
    </IonContent>
  </IonPage>
</template>

<script setup lang="ts">
import { IonContent, IonPage } from '@ionic/vue';
import educationOverlay from '@/assets/auth/login-education-overlay.jpg';
import avatarAdmin from '@/assets/auth/login-avatar-admin.jpg';
import avatarParents from '@/assets/auth/login-avatar-parents.jpg';
import avatarStudents from '@/assets/auth/login-avatar-students.jpg';
import avatarTeacher from '@/assets/auth/login-avatar-teacher.jpg';
import { schoolConfig } from '@/config/school';
</script>
