<template>
  <IonPage>
    <IonContent>
      <main class="grid min-h-screen bg-[#eef3fb] lg:grid-cols-[50%_50%]">
        <section class="relative hidden overflow-hidden bg-[#5d7df2] px-12 py-12 text-white lg:flex lg:flex-col lg:justify-between">
          <div class="absolute left-12 top-12 h-16 w-16 rounded-b-full bg-white" />
          <div class="absolute right-16 top-16 h-20 w-20 rounded-full border-[18px] border-white/20" />
          <div class="absolute bottom-[-8rem] right-[-5rem] h-80 w-80 rounded-full border-[42px] border-white/70" />
          <div class="absolute bottom-20 left-14 grid grid-cols-5 gap-2 opacity-80">
            <span v-for="item in 25" :key="item" class="h-1.5 w-1.5 rounded-full bg-white/70" />
          </div>
          <div class="absolute left-[42%] top-20 h-24 w-4 rounded-b-full bg-white/30" />
          <div class="absolute left-[46%] top-20 h-32 w-4 rounded-b-full bg-white/50" />

          <div class="relative">
            <div class="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-lg font-black text-[#5d7df2] shadow-lg shadow-indigo-950/10">
              {{ schoolConfig.initials }}
            </div>
            <p class="mt-20 text-sm font-black uppercase tracking-wide text-blue-100">{{ schoolConfig.name }}</p>
            <h1 class="mt-5 max-w-[28rem] text-[2.85rem] font-black leading-[1.05] text-white">
              School management starts here
            </h1>
            <p class="mt-5 max-w-[24rem] text-base font-medium leading-7 text-blue-50">
              Bring admissions, fees, attendance, results, staff, parents, and students into one calm portal.
            </p>
          </div>

          <div class="relative flex max-w-sm items-center gap-3 rounded-xl bg-white/15 p-4 backdrop-blur">
            <div class="flex h-11 w-11 items-center justify-center rounded-lg bg-white/20 text-sm font-black">OS</div>
            <div>
              <p class="text-sm font-black">Multi-school ready</p>
              <p class="mt-1 text-xs font-semibold text-blue-100">Every approved school gets isolated records.</p>
            </div>
          </div>
        </section>

        <section class="relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-8 sm:px-6">
          <div class="absolute right-[-7rem] top-[-8rem] h-80 w-80 rounded-full bg-[#9eb8fb]" />
          <div class="absolute bottom-[-8rem] right-[-5rem] h-80 w-80 rounded-full border-[38px] border-[#9eb8fb]" />
          <div class="absolute bottom-10 right-16 grid grid-cols-7 gap-1.5 opacity-60">
            <span v-for="item in 42" :key="item" class="h-1.5 w-1.5 rounded-full bg-[#9eb8fb]" />
          </div>
          <div class="relative w-full max-w-[27rem]">
            <slot />
          </div>
        </section>
      </main>
    </IonContent>
  </IonPage>
</template>

<script setup lang="ts">
import { IonContent, IonPage } from '@ionic/vue';
import { schoolConfig } from '@/config/school';
</script>
