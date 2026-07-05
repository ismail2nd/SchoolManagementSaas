<template>
  <main class="page-shell space-y-5">
    <h1 class="text-2xl font-bold text-ink">Fees</h1>
    <LoadingSpinner v-if="loading" />
    <EmptyState v-else-if="fees.length === 0" title="No fee records" description="Fee balances will appear here." :icon="cardOutline" />
    <AppTable v-else>
      <template #head>
        <tr>
          <th class="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Term</th>
          <th class="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Amount</th>
          <th class="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Paid</th>
          <th class="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Balance</th>
        </tr>
      </template>
      <tr v-for="fee in fees" :key="fee.id">
        <td class="px-4 py-4 font-semibold text-ink">{{ fee.term }} · {{ fee.session }}</td>
        <td class="px-4 py-4 text-sm text-slate-600">{{ formatMoney(fee.amount) }}</td>
        <td class="px-4 py-4 text-sm text-slate-600">{{ formatMoney(fee.amountPaid) }}</td>
        <td class="px-4 py-4 text-sm text-slate-600">{{ formatMoney(fee.balance) }}</td>
      </tr>
    </AppTable>
  </main>
</template>

<script setup lang="ts">
import { onMounted } from 'vue';
import { cardOutline } from 'ionicons/icons';
import AppTable from '@/components/common/AppTable.vue';
import EmptyState from '@/components/common/EmptyState.vue';
import LoadingSpinner from '@/components/common/LoadingSpinner.vue';
import { useAuth } from '@/composables/useAuth';
import { useFees } from '@/composables/useFees';
import { formatMoney } from '@/utils/formatMoney';

const { session } = useAuth();
const { fees, loading, load } = useFees(session.value?.schoolId);

onMounted(load);
</script>
