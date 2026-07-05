<template>
  <form class="space-y-5" @submit.prevent="submit">
    <div class="grid gap-4 sm:grid-cols-2">
      <AppInput v-model="form.admissionNumber" label="Admission number" required />
      <AppInput v-model="form.fullName" label="Full name" autocomplete="name" required />

      <label class="block">
        <span class="label">Gender</span>
        <select v-model="form.gender" required class="min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none focus:border-palm focus:ring-2 focus:ring-emerald-100">
          <option value="male">Male</option>
          <option value="female">Female</option>
        </select>
      </label>

      <AppInput v-model="form.dateOfBirth" label="Date of birth" type="date" required />

      <label class="block">
        <span class="label">Class</span>
        <select v-model="form.classId" required class="min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none focus:border-palm focus:ring-2 focus:ring-emerald-100">
          <option value="" disabled>Select class</option>
          <option v-for="classRoom in classes" :key="classRoom.id" :value="classRoom.id">
            {{ classRoom.name }} {{ classRoom.arm }}
          </option>
        </select>
      </label>

      <label class="block">
        <span class="label">Parent/guardian</span>
        <select v-model="form.parentId" required class="min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none focus:border-palm focus:ring-2 focus:ring-emerald-100">
          <option value="" disabled>Select parent</option>
          <option v-for="parent in parents" :key="parent.id" :value="parent.id">
            {{ parent.fullName }}
          </option>
        </select>
      </label>

      <label class="block">
        <span class="label">Status</span>
        <select v-model="form.status" class="min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none focus:border-palm focus:ring-2 focus:ring-emerald-100">
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
      </label>
    </div>

    <AppButton type="submit" :loading="loading" class="w-full">
      Save student
    </AppButton>
  </form>
</template>

<script setup lang="ts">
import { reactive, watch } from 'vue';
import AppButton from '@/components/common/AppButton.vue';
import AppInput from '@/components/common/AppInput.vue';
import type { ClassRoom, ParentProfile, Student, StudentPayload } from '@/types/academic';

const props = defineProps<{
  student?: Student | null;
  classes: ClassRoom[];
  parents: ParentProfile[];
  loading?: boolean;
}>();

const emit = defineEmits<{
  submit: [payload: StudentPayload];
}>();

const form = reactive<StudentPayload>({
  admissionNumber: '',
  fullName: '',
  gender: 'male',
  dateOfBirth: '',
  classId: '',
  parentId: '',
  status: 'active'
});

watch(
  () => props.student,
  (student) => {
    form.admissionNumber = student?.admissionNumber ?? '';
    form.fullName = student?.fullName ?? '';
    form.gender = student?.gender ?? 'male';
    form.dateOfBirth = student?.dateOfBirth ?? '';
    form.classId = student?.classId ?? '';
    form.parentId = student?.parentId ?? '';
    form.status = student?.status ?? 'active';
  },
  { immediate: true }
);

function submit() {
  emit('submit', { ...form });
}
</script>
