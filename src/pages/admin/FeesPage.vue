<template>
  <main class="page-shell space-y-4">
    <section class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 class="text-2xl font-black tracking-tight text-ink">Fees & payments</h1>
        <p class="mt-1 text-sm text-slate-600">1st Term - 2025/26 - manage invoices, record payments and issue receipts.</p>
      </div>
      <div class="flex gap-2">
        <button class="inline-flex min-h-10 items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 text-sm font-bold text-ink hover:bg-slate-50">
          <IonIcon :icon="downloadOutline" class="h-4 w-4" />
          Export
        </button>
        <AppButton :icon="addOutline" variant="secondary" @click="invoiceOpen = true">New invoice</AppButton>
      </div>
    </section>

    <section class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <div class="rounded-lg bg-ink p-5 text-white shadow-sm">
        <div class="flex items-center justify-between">
          <p class="text-xs font-bold uppercase tracking-wide text-slate-200">Invoiced</p>
          <div class="rounded-lg bg-white/10 p-2">
            <IonIcon :icon="cashOutline" class="h-4 w-4" />
          </div>
        </div>
        <p class="mt-6 text-3xl font-black tracking-tight">{{ formatMoney(stats.expected) }}</p>
      </div>
      <div class="rounded-lg bg-palm p-5 text-white shadow-sm">
        <div class="flex items-center justify-between">
          <p class="text-xs font-bold uppercase tracking-wide text-emerald-100">Collected</p>
          <div class="rounded-lg bg-white/15 p-2">
            <IonIcon :icon="cardOutline" class="h-4 w-4" />
          </div>
        </div>
        <p class="mt-6 text-3xl font-black tracking-tight">{{ formatMoney(stats.collected) }}</p>
        <p class="mt-2 text-xs font-bold">+ {{ collectionRate }}%</p>
      </div>
      <div class="rounded-lg bg-gold p-5 text-ink shadow-sm">
        <div class="flex items-center justify-between">
          <p class="text-xs font-bold uppercase tracking-wide text-amber-900/70">Outstanding</p>
          <div class="rounded-lg bg-amber-200/60 p-2">
            <IonIcon :icon="alertCircleOutline" class="h-4 w-4" />
          </div>
        </div>
        <p class="mt-6 text-3xl font-black tracking-tight">{{ formatMoney(stats.outstanding) }}</p>
      </div>
      <div class="surface p-5">
        <p class="text-xs font-bold uppercase tracking-wide text-slate-500">Collection rate</p>
        <p class="mt-5 text-3xl font-black tracking-tight text-ink">{{ collectionRate }}%</p>
        <p class="mt-5 text-right text-xs font-medium text-slate-500">of invoiced</p>
      </div>
    </section>

    <section class="space-y-4">
      <div class="surface p-3">
        <label class="flex max-w-sm items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2">
          <IonIcon :icon="searchOutline" class="h-4 w-4 text-slate-500" />
          <input
            v-model="searchQuery"
            class="min-w-0 flex-1 bg-transparent text-sm font-medium outline-none placeholder:text-slate-500"
            placeholder="Search invoice, student..."
          >
        </label>
      </div>

      <LoadingSpinner v-if="loading" />
      <EmptyState v-else-if="fees.length === 0" title="No fee invoices yet" description="Create a fee invoice for a student to begin payment tracking." :icon="cardOutline" />
      <div v-else class="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
        <table class="min-w-full text-sm">
          <thead class="bg-slate-50">
            <tr>
              <th class="px-4 py-3 text-left text-xs font-bold uppercase tracking-wide text-slate-500">Invoice</th>
              <th class="px-4 py-3 text-left text-xs font-bold uppercase tracking-wide text-slate-500">Student</th>
              <th class="px-4 py-3 text-left text-xs font-bold uppercase tracking-wide text-slate-500">Term</th>
              <th class="px-4 py-3 text-right text-xs font-bold uppercase tracking-wide text-slate-500">Invoiced</th>
              <th class="px-4 py-3 text-right text-xs font-bold uppercase tracking-wide text-slate-500">Paid</th>
              <th class="px-4 py-3 text-right text-xs font-bold uppercase tracking-wide text-slate-500">Balance</th>
              <th class="px-4 py-3 text-left text-xs font-bold uppercase tracking-wide text-slate-500">Status</th>
              <th class="px-4 py-3 text-right text-xs font-bold uppercase tracking-wide text-slate-500">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            <tr v-for="fee in filteredFees" :key="fee.id" class="hover:bg-slate-50/80">
              <td class="px-4 py-4 font-bold text-ink">INV-{{ fee.id.slice(0, 5).toUpperCase() }}</td>
              <td class="px-4 py-4">
                <p class="font-bold text-ink">{{ studentLookup.get(fee.studentId) || 'Unknown student' }}</p>
                <p class="text-xs font-medium text-slate-500">{{ fee.studentId }}</p>
              </td>
              <td class="px-4 py-4 text-slate-600">{{ fee.term }} - {{ fee.session }}</td>
              <td class="px-4 py-4 text-right font-medium text-ink">{{ formatMoney(fee.amount) }}</td>
              <td class="px-4 py-4 text-right font-bold text-palm">{{ formatMoney(fee.amountPaid) }}</td>
              <td class="px-4 py-4 text-right font-bold" :class="fee.balance > 0 ? 'text-red-600' : 'text-ink'">
                {{ formatMoney(fee.balance) }}
              </td>
              <td class="px-4 py-4">
                <span class="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold" :class="statusClass(fee.status)">
                  <span class="h-1.5 w-1.5 rounded-full bg-current" />
                  {{ statusLabel(fee.status) }}
                </span>
              </td>
              <td class="px-4 py-4">
                <div class="flex justify-end gap-2">
                  <button class="rounded-lg border border-slate-200 px-3 py-2 text-xs font-bold text-ink hover:bg-slate-50" @click="openPayment(fee)">
                    Record
                  </button>
                  <button class="rounded-lg p-2 text-slate-600 hover:bg-slate-100" @click="downloadReceipt(fee)">
                    <IonIcon :icon="sendOutline" class="h-4 w-4" />
                  </button>
                  <button class="rounded-lg p-2 text-slate-600 hover:bg-slate-100" @click="downloadReceipt(fee)">
                    <IonIcon :icon="printOutline" class="h-4 w-4" />
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <AppModal :open="invoiceOpen" title="Create fee invoice" @close="invoiceOpen = false">
      <FeeForm :students="students" :loading="saving" @submit="handleCreateFee" />
    </AppModal>

    <AppModal :open="paymentOpen" title="Record payment" @close="paymentOpen = false">
      <PaymentForm :loading="saving" @submit="handlePayment" />
    </AppModal>
  </main>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { IonIcon } from '@ionic/vue';
import {
  addOutline,
  alertCircleOutline,
  cardOutline,
  cashOutline,
  downloadOutline,
  printOutline,
  searchOutline,
  sendOutline
} from 'ionicons/icons';
import AppButton from '@/components/common/AppButton.vue';
import AppModal from '@/components/common/AppModal.vue';
import EmptyState from '@/components/common/EmptyState.vue';
import LoadingSpinner from '@/components/common/LoadingSpinner.vue';
import FeeForm from '@/components/forms/FeeForm.vue';
import PaymentForm from '@/components/forms/PaymentForm.vue';
import { useAuth } from '@/composables/useAuth';
import { useFees } from '@/composables/useFees';
import { useStudents } from '@/composables/useStudents';
import { showToast } from '@/composables/useToast';
import { getFeeStats } from '@/services/feeService';
import { downloadSimplePdf } from '@/services/pdfService';
import { getErrorMessage } from '@/utils/errors';
import { formatMoney } from '@/utils/formatMoney';
import type { Fee, FeePayload, FeeStatus, PaymentPayload } from '@/types/fees';

const { session } = useAuth();
const schoolId = session.value?.schoolId;
const { fees, loading, load, create, pay } = useFees(schoolId);
const { students, load: loadStudents } = useStudents(schoolId);
const invoiceOpen = ref(false);
const paymentOpen = ref(false);
const saving = ref(false);
const selectedFee = ref<Fee | null>(null);
const searchQuery = ref('');

const stats = computed(() => getFeeStats(fees.value));
const studentLookup = computed(() => new Map(students.value.map((student) => [student.id, student.fullName])));
const collectionRate = computed(() => (stats.value.expected === 0 ? 0 : Math.round((stats.value.collected / stats.value.expected) * 100)));
const filteredFees = computed(() => {
  const query = searchQuery.value.trim().toLowerCase();
  if (!query) return fees.value;

  return fees.value.filter((fee) => {
    const studentName = studentLookup.value.get(fee.studentId) ?? '';
    return [fee.id, studentName, fee.term, fee.session, fee.status].some((value) => value.toLowerCase().includes(query));
  });
});

onMounted(async () => {
  await Promise.all([load(), loadStudents()]);
});

function statusClass(status: FeeStatus) {
  return {
    'bg-red-50 text-red-700 ring-1 ring-red-200': status === 'unpaid' || status === 'overdue',
    'bg-amber-50 text-amber-700 ring-1 ring-amber-200': status === 'partial',
    'bg-emerald-50 text-palm ring-1 ring-emerald-200': status === 'paid'
  };
}

function statusLabel(status: FeeStatus) {
  if (status === 'paid') return 'Paid';
  if (status === 'partial') return 'Partial';
  return 'Owing';
}

function openPayment(fee: Fee) {
  selectedFee.value = fee;
  paymentOpen.value = true;
}

async function handleCreateFee(payload: FeePayload) {
  saving.value = true;
  try {
    await create(payload);
    invoiceOpen.value = false;
    showToast('Fee invoice created.', 'success');
  } catch (error) {
    showToast(getErrorMessage(error), 'danger');
  } finally {
    saving.value = false;
  }
}

async function handlePayment(payload: PaymentPayload) {
  if (!selectedFee.value) return;
  saving.value = true;
  try {
    await pay(selectedFee.value, payload);
    paymentOpen.value = false;
    showToast('Payment recorded.', 'success');
  } catch (error) {
    showToast(getErrorMessage(error), 'danger');
  } finally {
    saving.value = false;
  }
}

async function downloadReceipt(fee: Fee) {
  await downloadSimplePdf({
    title: 'School Fee Receipt',
    fileName: `receipt-${fee.id}.pdf`,
    lines: [
      `Student: ${studentLookup.value.get(fee.studentId) || 'Unknown student'}`,
      `Term: ${fee.term}`,
      `Session: ${fee.session}`,
      `Amount: ${formatMoney(fee.amount)}`,
      `Paid: ${formatMoney(fee.amountPaid)}`,
      `Balance: ${formatMoney(fee.balance)}`,
      `Status: ${fee.status}`
    ]
  });
}
</script>
