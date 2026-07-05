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
  'inline-flex min-h-10 items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-bold transition focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60',
  {
    'bg-palm text-white shadow-sm shadow-emerald-900/10 hover:bg-emerald-700 focus:ring-palm': props.variant === 'primary',
    'bg-ink text-white shadow-sm shadow-slate-900/10 hover:bg-slate-800 focus:ring-ink': props.variant === 'secondary',
    'bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-50 focus:ring-slate-300': props.variant === 'ghost',
    'bg-red-600 text-white shadow-sm shadow-red-900/10 hover:bg-red-700 focus:ring-red-500': props.variant === 'danger'
  }
]);
</script>
