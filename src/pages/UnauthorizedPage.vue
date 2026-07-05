<template>
  <IonPage>
    <IonContent>
      <main class="flex min-h-full items-center justify-center bg-cloud px-4 py-8">
        <section class="surface max-w-xl p-8 text-center">
          <div class="mx-auto flex h-14 w-14 items-center justify-center rounded-lg bg-red-50 text-red-700">
            <IonIcon :icon="lockClosedOutline" class="h-7 w-7" />
          </div>
          <h1 class="mt-5 text-2xl font-bold text-ink">Access unavailable</h1>
          <p class="mt-3 text-slate-600">
            Your account does not have permission to open this area.
          </p>
          <AppButton class="mt-6" variant="secondary" @click="router.replace('/auth/login')">
            Back to login
          </AppButton>
        </section>
      </main>
    </IonContent>
  </IonPage>
</template>

<script setup lang="ts">
import { IonContent, IonIcon, IonPage } from '@ionic/vue';
import { lockClosedOutline } from 'ionicons/icons';
import { useRouter } from 'vue-router';
import AppButton from '@/components/common/AppButton.vue';

const router = useRouter();
</script>
