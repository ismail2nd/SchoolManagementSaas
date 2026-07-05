<template>
  <main class="page-shell space-y-6">
    <header>
      <h1 class="text-2xl font-black tracking-tight text-ink sm:text-3xl">Bursary overview</h1>
      <p class="mt-1 text-sm font-medium text-slate-600">Track today's collections, arrears and top debtors.</p>
    </header>

    <section class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <article class="metric-card bg-palm text-white">
        <IonIcon :icon="cashOutline" class="metric-icon bg-white/10" />
        <p class="metric-label text-emerald-100">Today's collection</p>
        <p class="metric-value">{{ formatMoney(485000) }}</p>
        <p class="metric-trend">Up +120k</p>
      </article>
      <article class="metric-card bg-white text-ink">
        <IonIcon :icon="trendingUpOutline" class="metric-icon bg-slate-100 text-ink" />
        <p class="metric-label text-slate-500">This week</p>
        <p class="metric-value">{{ formatMoney(2140000) }}</p>
        <p class="metric-trend text-palm">Up +18%</p>
      </article>
      <article class="metric-card bg-ink text-white">
        <IonIcon :icon="cardOutline" class="metric-icon bg-white/10" />
        <p class="metric-label text-slate-300">Term collected</p>
        <p class="metric-value">{{ formatMoney(6920000) }}</p>
      </article>
      <article class="metric-card bg-gold text-ink">
        <IonIcon :icon="alertCircleOutline" class="metric-icon bg-white/15" />
        <p class="metric-label text-white">Outstanding</p>
        <p class="metric-value">{{ formatMoney(2140000) }}</p>
      </article>
    </section>

    <section class="grid gap-4 xl:grid-cols-[2fr_1fr]">
      <article class="surface p-5">
        <h2 class="text-base font-bold text-ink">Weekly collections (NGN M)</h2>
        <svg viewBox="0 0 640 260" class="mt-5 h-72 w-full" role="img" aria-label="Weekly collections">
          <g stroke="#e2e8f0" stroke-dasharray="4 4">
            <line x1="44" y1="20" x2="620" y2="20" />
            <line x1="44" y1="76" x2="620" y2="76" />
            <line x1="44" y1="132" x2="620" y2="132" />
            <line x1="44" y1="188" x2="620" y2="188" />
            <line x1="44" y1="244" x2="620" y2="244" />
          </g>
          <polyline points="44,210 154,186 264,150 374,104 492,82 620,48" fill="none" stroke="#27845a" stroke-width="4" />
          <g fill="#ffffff" stroke="#27845a" stroke-width="3">
            <circle cx="44" cy="210" r="4" />
            <circle cx="154" cy="186" r="4" />
            <circle cx="264" cy="150" r="4" />
            <circle cx="374" cy="104" r="4" />
            <circle cx="492" cy="82" r="4" />
            <circle cx="620" cy="48" r="4" />
          </g>
          <g fill="#64748b" font-size="13" font-weight="600">
            <text x="36" y="258">W1</text>
            <text x="146" y="258">W2</text>
            <text x="256" y="258">W3</text>
            <text x="366" y="258">W4</text>
            <text x="484" y="258">W5</text>
            <text x="610" y="258">W6</text>
          </g>
        </svg>
      </article>

      <article class="surface p-5">
        <h2 class="text-base font-bold text-ink">Aging buckets</h2>
        <div class="mt-6 space-y-5">
          <div v-for="bucket in agingBuckets" :key="bucket.label">
            <div class="mb-2 flex justify-between text-sm">
              <span>{{ bucket.label }}</span>
              <span class="font-bold">{{ formatMoney(bucket.amount) }}</span>
            </div>
            <div class="h-2 overflow-hidden rounded-full bg-slate-100">
              <div class="h-full rounded-full" :class="bucket.color" :style="{ width: bucket.width }" />
            </div>
          </div>
        </div>
      </article>
    </section>

    <section class="surface p-5">
      <h2 class="text-base font-bold text-ink">Top debtors</h2>
      <div class="mt-4 grid gap-3 lg:grid-cols-2">
        <RouterLink
          v-for="debtor in debtors"
          :key="debtor.invoice"
          to="/accountant/fees"
          class="flex items-center justify-between rounded-md border border-slate-200 p-4 hover:bg-slate-50"
        >
          <div class="flex items-center gap-3">
            <span class="grid h-9 w-9 place-items-center rounded-full bg-red-50 text-sm font-black text-red-500">
              {{ debtor.initial }}
            </span>
            <div>
              <p class="font-bold text-ink">{{ debtor.name }}</p>
              <p class="text-sm text-slate-500">{{ debtor.className }} - {{ debtor.invoice }}</p>
            </div>
          </div>
          <div class="text-right">
            <p class="font-black text-red-600">{{ formatMoney(debtor.balance) }}</p>
            <p class="text-xs text-slate-500">balance</p>
          </div>
        </RouterLink>
      </div>
    </section>
  </main>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router';
import { IonIcon } from '@ionic/vue';
import { alertCircleOutline, cardOutline, cashOutline, trendingUpOutline } from 'ionicons/icons';
import { formatMoney } from '@/utils/formatMoney';

const agingBuckets = [
  { label: 'Current', amount: 320000, width: '15%', color: 'bg-palm' },
  { label: '1-30 days', amount: 720000, width: '35%', color: 'bg-ink' },
  { label: '31-60 days', amount: 620000, width: '30%', color: 'bg-gold' },
  { label: '60+ days', amount: 480000, width: '22%', color: 'bg-red-500' }
];

const debtors = [
  { initial: 'T', name: 'Tunde Bakare', className: 'SS1B', invoice: 'INV-2602', balance: 100000 },
  { initial: 'H', name: 'Halima Yusuf', className: 'JSS3 A', invoice: 'INV-2603', balance: 195000 },
  { initial: 'B', name: 'Blessing Adekunle', className: 'JSS1 C', invoice: 'INV-2605', balance: 75000 },
  { initial: 'C', name: 'Chiamaka Obi', className: 'JSS2 B', invoice: 'INV-2607', balance: 185000 }
];
</script>

<style scoped>
.metric-card {
  position: relative;
  min-height: 9.375rem;
  border-radius: 0.5rem;
  border: 1px solid rgb(226 232 240);
  padding: 1.5rem 1.25rem;
  box-shadow: 0 1px 2px rgb(15 23 42 / 0.06);
}

.metric-icon {
  position: absolute;
  right: 1.25rem;
  top: 1.25rem;
  display: grid;
  height: 2rem;
  width: 2rem;
  place-items: center;
  border-radius: 0.375rem;
}

.metric-label {
  font-size: 0.75rem;
  font-weight: 900;
  text-transform: uppercase;
}

.metric-value {
  margin-top: 1.75rem;
  font-size: clamp(1.75rem, 2.6vw, 2.25rem);
  font-weight: 900;
  line-height: 1;
  white-space: nowrap;
}

.metric-trend {
  margin-top: 1rem;
  font-size: 0.75rem;
  font-weight: 800;
}
</style>
