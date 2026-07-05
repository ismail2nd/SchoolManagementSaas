import { ref } from 'vue';
import { createTeacher, listTeachers, updateTeacher } from '@/services/teacherService';
import type { Teacher, TeacherPayload } from '@/types/academic';

export function useTeachers(schoolId?: string) {
  const teachers = ref<Teacher[]>([]);
  const loading = ref(false);

  async function load() {
    if (!schoolId) return;
    loading.value = true;
    teachers.value = await listTeachers(schoolId);
    loading.value = false;
  }

  async function save(payload: TeacherPayload, teacherId?: string) {
    if (!schoolId) return;
    if (teacherId) {
      await updateTeacher(schoolId, teacherId, payload);
    } else {
      await createTeacher(schoolId, payload);
    }
    await load();
  }

  return {
    teachers,
    loading,
    load,
    save
  };
}
