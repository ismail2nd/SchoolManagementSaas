<template>
  <label class="block">
    <span class="label">{{ label }}</span>
    <input
      v-model="model"
      :type="type"
      :autocomplete="autocomplete"
      :placeholder="placeholder"
      :required="required"
      class="min-h-11 w-full rounded-lg border border-slate-200 bg-white px-3.5 text-sm font-medium text-slate-900 outline-none transition placeholder:font-normal placeholder:text-slate-400 hover:border-slate-300 focus:border-palm focus:ring-4 focus:ring-emerald-100"
    >
  </label>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    label: string;
    type?: string;
    autocomplete?: string;
    placeholder?: string;
    required?: boolean;
  }>(),
  {
    type: 'text',
    autocomplete: 'off',
    placeholder: '',
    required: false
  }
);

const model = defineModel<string>({ required: true });
</script>
