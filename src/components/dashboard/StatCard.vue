<template>
  <div class="surface group relative overflow-hidden p-5 transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-slate-900/[0.06]">
    <div class="absolute right-[-2.5rem] top-[-2.5rem] h-24 w-24 rounded-full opacity-10" :class="haloClass" />
    <div class="flex items-center justify-between gap-4">
      <div>
        <p class="text-xs font-black uppercase text-slate-500">{{ label }}</p>
        <p class="mt-2 text-2xl font-black tracking-tight text-ink sm:text-3xl">{{ value }}</p>
      </div>
      <div class="flex h-12 w-12 items-center justify-center rounded-xl shadow-sm transition group-hover:scale-105" :class="toneClass">
        <IonIcon :icon="icon" class="h-5 w-5" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { IonIcon } from '@ionic/vue';

const props = withDefaults(
  defineProps<{
    label: string;
    value: string | number;
    icon: string;
    tone?: 'green' | 'blue' | 'gold' | 'red';
  }>(),
  {
    tone: 'green'
  }
);

const toneClass = computed(() => ({
  'bg-emerald-50 text-palm ring-1 ring-emerald-100': props.tone === 'green',
  'bg-blue-50 text-blue-700': props.tone === 'blue',
  'bg-amber-50 text-amber-700': props.tone === 'gold',
  'bg-red-50 text-red-700': props.tone === 'red'
}));

const haloClass = computed(() => ({
  'bg-palm': props.tone === 'green',
  'bg-blue-600': props.tone === 'blue',
  'bg-amber-500': props.tone === 'gold',
  'bg-red-500': props.tone === 'red'
}));
</script>
