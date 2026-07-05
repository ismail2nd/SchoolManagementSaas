<template>
  <form class="space-y-4" @submit.prevent="submit">
    <AppInput v-model="form.name" label="Class name" placeholder="Primary 4" required />
    <AppInput v-model="form.arm" label="Arm" placeholder="Gold" required />

    <label class="block">
      <span class="label">Class teacher</span>
      <select v-model="form.teacherId" class="min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none focus:border-palm focus:ring-2 focus:ring-emerald-100">
        <option value="">Not assigned</option>
        <option v-for="teacher in teachers" :key="teacher.id" :value="teacher.id">
          {{ teacher.fullName }}
        </option>
      </select>
    </label>

    <AppButton type="submit" :loading="loading" class="w-full">
      Save class
    </AppButton>
  </form>
</template>

<script setup lang="ts">
import { reactive, watch } from 'vue';
import AppButton from '@/components/common/AppButton.vue';
import AppInput from '@/components/common/AppInput.vue';
import type { ClassPayload, ClassRoom, Teacher } from '@/types/academic';

const props = defineProps<{
  classRoom?: ClassRoom | null;
  teachers: Teacher[];
  loading?: boolean;
}>();

const emit = defineEmits<{
  submit: [payload: ClassPayload];
}>();

const form = reactive<ClassPayload>({
  name: '',
  arm: '',
  teacherId: ''
});

watch(
  () => props.classRoom,
  (classRoom) => {
    form.name = classRoom?.name ?? '';
    form.arm = classRoom?.arm ?? '';
    form.teacherId = classRoom?.teacherId ?? '';
  },
  { immediate: true }
);

function submit() {
  emit('submit', { ...form });
}
</script>
