<template>
  <main class="page-shell space-y-4">
    <section class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 class="text-2xl font-black tracking-tight text-ink">Parents & guardians</h1>
        <p class="mt-1 text-sm text-slate-600">Link parents to their children and manage portal access.</p>
      </div>
      <AppButton :icon="addOutline" variant="secondary" @click="openCreate">Add parent</AppButton>
    </section>

    <section class="surface p-3">
      <label class="flex max-w-sm items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2">
        <IonIcon :icon="searchOutline" class="h-4 w-4 text-slate-500" />
        <input
          v-model="searchQuery"
          class="min-w-0 flex-1 bg-transparent text-sm font-medium outline-none placeholder:text-slate-500"
          placeholder="Search parent, phone, email..."
        >
      </label>
    </section>

    <LoadingSpinner v-if="loading" />
    <EmptyState v-else-if="parents.length === 0" title="No parents yet" description="Add parents before linking students to guardians." :icon="peopleOutline" />
    <div v-else class="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
      <table class="min-w-full text-sm">
        <thead class="bg-slate-50">
          <tr>
            <th class="px-4 py-3 text-left text-xs font-bold uppercase tracking-wide text-slate-500">Parent</th>
            <th class="px-4 py-3 text-left text-xs font-bold uppercase tracking-wide text-slate-500">Children</th>
            <th class="px-4 py-3 text-left text-xs font-bold uppercase tracking-wide text-slate-500">Phone</th>
            <th class="px-4 py-3 text-left text-xs font-bold uppercase tracking-wide text-slate-500">Portal</th>
            <th class="px-4 py-3 text-right text-xs font-bold uppercase tracking-wide text-slate-500">Action</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-slate-100">
          <tr v-for="parent in filteredParents" :key="parent.id" class="hover:bg-slate-50/80">
            <td class="px-4 py-4">
              <div class="flex items-center gap-3">
                <div class="flex h-9 w-9 items-center justify-center rounded-full bg-amber-50 text-xs font-black text-gold">
                  {{ initials(parent.fullName) }}
                </div>
                <div>
                  <p class="font-bold text-ink">{{ parent.fullName }}</p>
                  <p class="text-xs font-medium text-slate-500">{{ parent.email }}</p>
                </div>
              </div>
            </td>
            <td class="px-4 py-4">
              <div class="flex flex-wrap gap-1">
                <span
                  v-for="childId in parent.childrenIds"
                  :key="childId"
                  class="rounded bg-slate-100 px-2 py-1 text-xs font-medium text-slate-700"
                >
                  {{ childId }}
                </span>
                <span v-if="parent.childrenIds.length === 0" class="text-sm text-slate-500">No children linked</span>
              </div>
            </td>
            <td class="px-4 py-4 font-medium text-ink">{{ parent.phone }}</td>
            <td class="px-4 py-4">
              <span class="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-bold text-palm ring-1 ring-emerald-200">
                <span class="h-1.5 w-1.5 rounded-full bg-current" />
                Active
              </span>
            </td>
            <td class="px-4 py-4">
              <div class="flex justify-end gap-2">
                <button class="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-bold text-ink hover:bg-slate-100">
                  <IonIcon :icon="linkOutline" class="h-4 w-4" />
                  Link child
                </button>
                <button class="rounded-lg p-2 text-slate-600 hover:bg-slate-100" @click="openEdit(parent)">
                  <IonIcon :icon="chatboxOutline" class="h-4 w-4" />
                </button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <AppModal :open="modalOpen" :title="selectedParent ? 'Edit parent' : 'Add parent'" @close="modalOpen = false">
      <ParentForm :parent="selectedParent" :loading="saving" @submit="handleSave" />
    </AppModal>
  </main>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { IonIcon } from '@ionic/vue';
import { addOutline, chatboxOutline, linkOutline, peopleOutline, searchOutline } from 'ionicons/icons';
import AppButton from '@/components/common/AppButton.vue';
import AppModal from '@/components/common/AppModal.vue';
import EmptyState from '@/components/common/EmptyState.vue';
import LoadingSpinner from '@/components/common/LoadingSpinner.vue';
import ParentForm from '@/components/forms/ParentForm.vue';
import { useAuth } from '@/composables/useAuth';
import { useParents } from '@/composables/useParents';
import { showToast } from '@/composables/useToast';
import { getErrorMessage } from '@/utils/errors';
import type { ParentPayload, ParentProfile } from '@/types/academic';

const { session } = useAuth();
const { parents, loading, load, save } = useParents(session.value?.schoolId);
const modalOpen = ref(false);
const saving = ref(false);
const selectedParent = ref<ParentProfile | null>(null);
const searchQuery = ref('');

const filteredParents = computed(() => {
  const query = searchQuery.value.trim().toLowerCase();
  if (!query) return parents.value;

  return parents.value.filter((parent) =>
    [parent.fullName, parent.email, parent.phone].some((value) => value.toLowerCase().includes(query))
  );
});

onMounted(load);

function initials(name: string) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('');
}

function openCreate() {
  selectedParent.value = null;
  modalOpen.value = true;
}

function openEdit(parent: ParentProfile) {
  selectedParent.value = parent;
  modalOpen.value = true;
}

async function handleSave(payload: ParentPayload) {
  saving.value = true;
  try {
    await save(payload, selectedParent.value?.id);
    modalOpen.value = false;
    showToast('Parent saved.', 'success');
  } catch (error) {
    showToast(getErrorMessage(error), 'danger');
  } finally {
    saving.value = false;
  }
}
</script>
