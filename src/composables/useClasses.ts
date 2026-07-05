import { ref } from 'vue';
import { createClass, listClasses, updateClass } from '@/services/classService';
import type { ClassPayload, ClassRoom } from '@/types/academic';

export function useClasses(schoolId?: string) {
  const classes = ref<ClassRoom[]>([]);
  const loading = ref(false);

  async function load() {
    if (!schoolId) return;
    loading.value = true;
    classes.value = await listClasses(schoolId);
    loading.value = false;
  }

  async function save(payload: ClassPayload, classId?: string) {
    if (!schoolId) return;
    if (classId) {
      await updateClass(schoolId, classId, payload);
    } else {
      await createClass(schoolId, payload);
    }
    await load();
  }

  return {
    classes,
    loading,
    load,
    save
  };
}
