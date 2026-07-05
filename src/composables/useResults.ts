import { ref } from 'vue';
import { createResult, listResults, updateResult } from '@/services/resultService';
import type { Result, ResultPayload } from '@/types/exams';

export function useResults(schoolId?: string) {
  const results = ref<Result[]>([]);
  const loading = ref(false);

  async function load() {
    if (!schoolId) return;
    loading.value = true;
    results.value = await listResults(schoolId);
    loading.value = false;
  }

  async function save(payload: ResultPayload, resultId?: string) {
    if (!schoolId) return;
    if (resultId) {
      await updateResult(schoolId, resultId, payload);
    } else {
      await createResult(schoolId, payload);
    }
    await load();
  }

  return { results, loading, load, save };
}
