import { ref } from 'vue';
import { createStudent, listStudents, updateStudent } from '@/services/studentService';
import type { Student, StudentPayload } from '@/types/academic';

export function useStudents(schoolId?: string) {
  const students = ref<Student[]>([]);
  const loading = ref(false);

  async function load() {
    if (!schoolId) return;
    loading.value = true;
    students.value = await listStudents(schoolId);
    loading.value = false;
  }

  async function save(payload: StudentPayload, studentId?: string) {
    if (!schoolId) return;
    if (studentId) {
      await updateStudent(schoolId, studentId, payload);
    } else {
      await createStudent(schoolId, payload);
    }
    await load();
  }

  return {
    students,
    loading,
    load,
    save
  };
}
