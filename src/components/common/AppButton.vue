<template>
  <button
    :type="type"
    :disabled="disabled || loading"
    :class="buttonClasses"
  >
    <IonSpinner v-if="loading" name="crescent" class="h-4 w-4" />
    <IonIcon v-else-if="icon" :icon="icon" class="h-4 w-4" />
    <span><slot /></span>
  </button>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { IonIcon, IonSpinner } from '@ionic/vue';

const props = withDefaults(
  defineProps<{
    type?: 'button' | 'submit' | 'reset';
    variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
    loading?: boolean;
    disabled?: boolean;
    icon?: string;
  }>(),
  {
    type: 'button',
    variant: 'primary',
    loading: false,
    disabled: false,
    icon: ''
  }
);

const buttonClasses = computed(() => [
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-black transition focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 active:scale-[0.99]',
  {
    'bg-gradient-to-r from-palm to-emerald-600 text-white shadow-lg shadow-emerald-900/15 hover:from-emerald-700 hover:to-emerald-600 focus:ring-palm': props.variant === 'primary',
    'bg-gradient-to-r from-ink to-slate-800 text-white shadow-lg shadow-slate-900/15 hover:from-slate-900 hover:to-slate-800 focus:ring-ink': props.variant === 'secondary',
    'bg-white text-slate-700 ring-1 ring-slate-200 shadow-sm hover:bg-slate-50 focus:ring-slate-300': props.variant === 'ghost',
    'bg-red-600 text-white shadow-lg shadow-red-900/15 hover:bg-red-700 focus:ring-red-500': props.variant === 'danger'
  }
]);
</script>
