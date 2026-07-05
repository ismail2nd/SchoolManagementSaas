import { ref } from 'vue';
import { listAttendance, saveAttendance } from '@/services/attendanceService';
import type { AttendancePayload, AttendanceSheet } from '@/types/attendance';

export function useAttendance(schoolId?: string) {
  const sheets = ref<AttendanceSheet[]>([]);
  const loading = ref(false);

  async function load() {
    if (!schoolId) return;
    loading.value = true;
    sheets.value = await listAttendance(schoolId);
    loading.value = false;
  }

  async function save(payload: AttendancePayload) {
    if (!schoolId) return;
    await saveAttendance(schoolId, payload);
    await load();
  }

  return {
    sheets,
    loading,
    load,
    save
  };
}
