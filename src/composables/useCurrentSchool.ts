import { ref } from 'vue';
import { getSchool } from '@/services/schoolService';
import type { School } from '@/types/school';

export function useCurrentSchool() {
  const school = ref<School | null>(null);
  const loading = ref(false);

  async function load(schoolId?: string) {
    if (!schoolId) {
      school.value = null;
      return;
    }

    loading.value = true;
    school.value = await getSchool(schoolId);
    loading.value = false;
  }

  return {
    school,
    loading,
    load
  };
}
