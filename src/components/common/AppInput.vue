<template>
  <label class="block">
    <span class="label">{{ label }}</span>
    <input
      v-model="model"
      :type="type"
      :autocomplete="autocomplete"
      :placeholder="placeholder"
      :required="required"
      class="field"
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
