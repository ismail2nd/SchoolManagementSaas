import { ref } from 'vue';
import { createParent, listParents, updateParent } from '@/services/parentService';
import type { ParentPayload, ParentProfile } from '@/types/academic';

export function useParents(schoolId?: string) {
  const parents = ref<ParentProfile[]>([]);
  const loading = ref(false);

  async function load() {
    if (!schoolId) return;
    loading.value = true;
    parents.value = await listParents(schoolId);
    loading.value = false;
  }

  async function save(payload: ParentPayload, parentId?: string) {
    if (!schoolId) return;
    if (parentId) {
      await updateParent(schoolId, parentId, payload);
    } else {
      await createParent(schoolId, payload);
    }
    await load();
  }

  return {
    parents,
    loading,
    load,
    save
  };
}
