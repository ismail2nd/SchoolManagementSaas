<template>
  <div class="surface flex flex-col items-center justify-center px-6 py-14 text-center">
    <div class="mb-4 flex h-14 w-14 items-center justify-center rounded-lg bg-emerald-50 text-palm ring-1 ring-emerald-100">
      <IonIcon :icon="icon || fileTrayOutline" class="h-7 w-7" />
    </div>
    <h3 class="text-lg font-bold text-ink">{{ title }}</h3>
    <p v-if="description" class="mt-2 max-w-md text-sm leading-6 text-slate-600">{{ description }}</p>
    <div v-if="$slots.default" class="mt-5">
      <slot />
    </div>
  </div>
</template>

<script setup lang="ts">
import { IonIcon } from '@ionic/vue';
import { fileTrayOutline } from 'ionicons/icons';

defineProps<{
  title: string;
  description?: string;
  icon?: string;
}>();
</script>
