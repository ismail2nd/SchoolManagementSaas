<template>
  <IonPage>
    <IonContent>
      <main class="flex min-h-full items-center justify-center bg-cloud px-4 py-8">
        <section class="surface max-w-xl p-8 text-center">
          <div class="mx-auto flex h-14 w-14 items-center justify-center rounded-lg bg-amber-50 text-amber-700">
            <IonIcon :icon="hourglassOutline" class="h-7 w-7" />
          </div>
          <h1 class="mt-5 text-2xl font-bold text-ink">Approval pending</h1>
          <p class="mt-3 text-slate-600">
            Your school registration has been received. A Super Admin must activate the school before you can access the dashboard.
          </p>
          <p v-if="session?.email" class="mt-4 rounded-lg bg-slate-50 px-4 py-3 text-sm text-slate-600">
            After approval, sign in with your First School Admin login email:
            <span class="block break-all font-bold text-ink">{{ session.email }}</span>
          </p>
          <AppButton class="mt-6" variant="secondary" @click="handleLogout">
            Sign out
          </AppButton>
        </section>
      </main>
    </IonContent>
  </IonPage>
</template>

<script setup lang="ts">
import { IonContent, IonIcon, IonPage } from '@ionic/vue';
import { hourglassOutline } from 'ionicons/icons';
import { useRouter } from 'vue-router';
import AppButton from '@/components/common/AppButton.vue';
import { useAuth } from '@/composables/useAuth';

const router = useRouter();
const { logout, session } = useAuth();

async function handleLogout() {
  await logout();
  router.replace('/auth/login');
}
</script>
