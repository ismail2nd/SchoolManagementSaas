<template>
  <form class="space-y-4" @submit.prevent="submit">
    <AppInput v-model="amount" label="Payment amount" type="number" required />
    <label class="block">
      <span class="label">Payment method</span>
      <select v-model="form.method" class="min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm outline-none focus:border-palm focus:ring-2 focus:ring-emerald-100">
        <option value="cash">Cash</option>
        <option value="transfer">Transfer</option>
        <option value="pos">POS</option>
        <option value="bank_deposit">Bank deposit</option>
      </select>
    </label>
    <AppInput v-model="form.reference" label="Reference" placeholder="Receipt or bank reference" required />
    <AppInput v-model="form.paidAt" label="Payment date" type="date" required />
    <AppButton type="submit" :loading="loading" class="w-full">Record payment</AppButton>
  </form>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue';
import AppButton from '@/components/common/AppButton.vue';
import AppInput from '@/components/common/AppInput.vue';
import type { PaymentPayload } from '@/types/fees';

defineProps<{
  loading?: boolean;
}>();

const emit = defineEmits<{
  submit: [payload: PaymentPayload];
}>();

const amount = ref('');
const form = reactive<PaymentPayload>({
  amount: 0,
  method: 'cash',
  reference: '',
  paidAt: new Date().toISOString().slice(0, 10)
});

function submit() {
  emit('submit', {
    ...form,
    amount: Number(amount.value)
  });
}
</script>
