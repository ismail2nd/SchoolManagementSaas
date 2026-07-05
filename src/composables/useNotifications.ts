import { ref } from 'vue';
import { createNotification, listNotifications } from '@/services/notificationService';
import type { NotificationMessage, NotificationPayload } from '@/types/notification';

export function useNotifications(schoolId?: string) {
  const notifications = ref<NotificationMessage[]>([]);
  const loading = ref(false);

  async function load() {
    if (!schoolId) return;
    loading.value = true;
    notifications.value = await listNotifications(schoolId);
    loading.value = false;
  }

  async function create(payload: NotificationPayload) {
    if (!schoolId) return;
    await createNotification(schoolId, payload);
    await load();
  }

  return { notifications, loading, load, create };
}
