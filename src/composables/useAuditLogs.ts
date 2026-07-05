import { ref } from 'vue';
import { listAuditLogs } from '@/services/auditQueryService';
import type { AuditLog } from '@/types/audit';

export function useAuditLogs(schoolId?: string) {
  const auditLogs = ref<AuditLog[]>([]);
  const loading = ref(false);

  async function load() {
    loading.value = true;
    auditLogs.value = await listAuditLogs(schoolId);
    loading.value = false;
  }

  return { auditLogs, loading, load };
}
