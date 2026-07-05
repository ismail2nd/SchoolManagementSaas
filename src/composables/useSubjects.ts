import { ref } from 'vue';
import { createSubject, listSubjects, updateSubject } from '@/services/subjectService';
import type { Subject, SubjectPayload } from '@/types/academic';

export function useSubjects(schoolId?: string) {
  const subjects = ref<Subject[]>([]);
  const loading = ref(false);

  async function load() {
    if (!schoolId) return;
    loading.value = true;
    subjects.value = await listSubjects(schoolId);
    loading.value = false;
  }

  async function save(payload: SubjectPayload, subjectId?: string) {
    if (!schoolId) return;
    if (subjectId) {
      await updateSubject(schoolId, subjectId, payload);
    } else {
      await createSubject(schoolId, payload);
    }
    await load();
  }

  return {
    subjects,
    loading,
    load,
    save
  };
}
