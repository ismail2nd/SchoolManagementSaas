import { ref } from 'vue';
import { addPayment, createFee, listFees } from '@/services/feeService';
import type { Fee, FeePayload, PaymentPayload } from '@/types/fees';

export function useFees(schoolId?: string) {
  const fees = ref<Fee[]>([]);
  const loading = ref(false);

  async function load() {
    if (!schoolId) return;
    loading.value = true;
    fees.value = await listFees(schoolId);
    loading.value = false;
  }

  async function create(payload: FeePayload) {
    if (!schoolId) return;
    await createFee(schoolId, payload);
    await load();
  }

  async function pay(fee: Fee, payload: PaymentPayload) {
    if (!schoolId) return;
    await addPayment(schoolId, fee, payload);
    await load();
  }

  return {
    fees,
    loading,
    load,
    create,
    pay
  };
}
