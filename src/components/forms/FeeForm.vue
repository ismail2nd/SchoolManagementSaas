<template>
  <form class="space-y-4" @submit.prevent="submit">
    <label class="block">
      <span class="label">Student</span>
      <select v-model="form.studentId" required class="min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm outline-none focus:border-palm focus:ring-2 focus:ring-emerald-100">
        <option value="" disabled>Select student</option>
        <option v-for="student in students" :key="student.id" :value="student.id">{{ student.fullName }}</option>
      </select>
    </label>
    <AppInput v-model="amount" label="Amount" type="number" required />
    <AppInput v-model="form.term" label="Term" placeholder="First Term" required />
    <AppInput v-model="form.session" label="Session" placeholder="2026/2027" required />
    <AppButton type="submit" :loading="loading" class="w-full">Create fee invoice</AppButton>
  </form>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue';
import AppButton from '@/components/common/AppButton.vue';
import AppInput from '@/components/common/AppInput.vue';
import type { FeePayload } from '@/types/fees';
import type { Student } from '@/types/academic';

defineProps<{
  students: Student[];
  loading?: boolean;
}>();

const emit = defineEmits<{
  submit: [payload: FeePayload];
}>();

const amount = ref('');
const form = reactive({
  studentId: '',
  term: '',
  session: ''
});

function submit() {
  emit('submit', {
    ...form,
    amount: Number(amount.value)
  });
}
</script>
