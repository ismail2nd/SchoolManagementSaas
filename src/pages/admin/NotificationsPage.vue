<template>
  <main class="page-shell space-y-5">
    <section>
      <h1 class="text-2xl font-black tracking-tight text-ink">Notifications</h1>
      <p class="mt-1 text-sm text-slate-600">Send announcements to parents, staff and students across channels.</p>
    </section>

    <section class="grid gap-4 xl:grid-cols-[1.55fr_1fr]">
      <div class="surface p-5">
        <div class="mb-5 flex items-center gap-2">
          <IonIcon :icon="sendOutline" class="h-5 w-5 text-ink" />
          <h2 class="font-bold text-ink">Compose message</h2>
        </div>

        <NotificationForm :loading="saving" @submit="handleCreate" />
      </div>

      <div class="surface p-5">
        <div class="mb-5 flex items-center justify-between">
          <div class="flex items-center gap-2">
            <IonIcon :icon="notificationsOutline" class="h-5 w-5 text-ink" />
            <h2 class="font-bold text-ink">Sent recently</h2>
          </div>
          <p class="text-xs font-medium text-slate-500">{{ notifications.length }} messages</p>
        </div>

        <LoadingSpinner v-if="loading" />
        <div v-else-if="notifications.length === 0" class="rounded-lg border border-slate-200 p-4 text-sm text-slate-600">
          No notifications yet.
        </div>
        <div v-else class="space-y-3">
          <article
            v-for="notification in notifications.slice(0, 5)"
            :key="notification.id"
            class="rounded-lg border border-slate-200 p-4"
          >
            <div class="flex items-start justify-between gap-3">
              <div>
                <div class="flex items-center gap-2">
                  <span class="h-1.5 w-1.5 rounded-full" :class="notification.status === 'sent' ? 'bg-gold' : 'bg-slate-300'" />
                  <h3 class="font-bold text-ink">{{ notification.title }}</h3>
                </div>
                <p class="mt-2 text-sm leading-6 text-slate-600">{{ notification.body }}</p>
                <div class="mt-3 flex flex-wrap gap-2">
                  <span class="rounded bg-slate-100 px-2 py-1 text-xs font-medium text-slate-700">{{ notification.audience }}</span>
                  <span class="text-xs font-medium text-slate-500">{{ notification.channel }}</span>
                </div>
              </div>
              <span class="text-xs font-medium text-slate-500">recent</span>
            </div>
          </article>
        </div>
      </div>
    </section>
  </main>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { IonIcon } from '@ionic/vue';
import { notificationsOutline, sendOutline } from 'ionicons/icons';
import LoadingSpinner from '@/components/common/LoadingSpinner.vue';
import NotificationForm from '@/components/forms/NotificationForm.vue';
import { useAuth } from '@/composables/useAuth';
import { useNotifications } from '@/composables/useNotifications';
import { showToast } from '@/composables/useToast';
import { getErrorMessage } from '@/utils/errors';
import type { NotificationPayload } from '@/types/notification';

const { session } = useAuth();
const { notifications, loading, load, create } = useNotifications(session.value?.schoolId);
const saving = ref(false);

onMounted(load);

async function handleCreate(payload: NotificationPayload) {
  saving.value = true;
  try {
    await create(payload);
    showToast('Notification saved.', 'success');
  } catch (error) {
    showToast(getErrorMessage(error), 'danger');
  } finally {
    saving.value = false;
  }
}
</script>
