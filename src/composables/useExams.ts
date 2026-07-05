import { ref } from 'vue';
import { createExam, listExams, updateExam } from '@/services/examService';
import type { Exam, ExamPayload } from '@/types/exams';

export function useExams(schoolId?: string) {
  const exams = ref<Exam[]>([]);
  const loading = ref(false);

  async function load() {
    if (!schoolId) return;
    loading.value = true;
    exams.value = await listExams(schoolId);
    loading.value = false;
  }

  async function save(payload: ExamPayload, examId?: string) {
    if (!schoolId) return;
    if (examId) {
      await updateExam(schoolId, examId, payload);
    } else {
      await createExam(schoolId, payload);
    }
    await load();
  }

  return { exams, loading, load, save };
}
