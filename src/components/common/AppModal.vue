<template>
  <IonModal :is-open="open" @didDismiss="$emit('close')">
    <IonContent>
      <div class="mx-auto flex min-h-full max-w-2xl flex-col justify-center p-4 sm:p-6">
        <div class="surface overflow-hidden">
          <div class="h-1 bg-palm" />
          <div class="p-6">
            <div class="mb-5 flex items-start justify-between gap-4">
              <div>
                <h2 class="text-xl font-bold text-ink">{{ title }}</h2>
                <p v-if="description" class="mt-1 text-sm text-slate-600">{{ description }}</p>
              </div>
              <button class="rounded-lg p-2 text-slate-500 hover:bg-slate-100" type="button" @click="$emit('close')">
                <IonIcon :icon="closeOutline" class="h-5 w-5" />
              </button>
            </div>
            <slot />
          </div>
        </div>
      </div>
    </IonContent>
  </IonModal>
</template>

<script setup lang="ts">
import { IonContent, IonIcon, IonModal } from '@ionic/vue';
import { closeOutline } from 'ionicons/icons';

defineProps<{
  open: boolean;
  title: string;
  description?: string;
}>();

defineEmits<{
  close: [];
}>();
</script>
