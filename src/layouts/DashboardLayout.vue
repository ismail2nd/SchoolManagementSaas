<template>
  <IonPage>
    <IonContent>
      <div class="flex min-h-full bg-cloud">
        <Sidebar :session="session" />
        <div class="min-w-0 flex-1">
          <Topbar :title="pageTitle" :session="session" @logout="handleLogout" />
          <div class="pb-20 lg:pb-0">
            <RouterView />
          </div>
          <nav class="fixed inset-x-0 bottom-0 z-30 border-t border-slate-200/80 bg-white/95 px-2 pb-2 pt-1 shadow-2xl shadow-slate-950/10 backdrop-blur lg:hidden">
            <div class="grid grid-cols-5 gap-1">
              <RouterLink
                v-for="item in mobileItems"
                :key="item.to"
                :to="item.to"
                class="flex h-14 flex-col items-center justify-center gap-1 rounded-xl text-[11px] font-bold text-slate-500 transition"
                active-class="bg-emerald-50 text-palm"
              >
                <IonIcon :icon="item.icon" class="h-5 w-5" />
                <span>{{ item.label }}</span>
              </RouterLink>
            </div>
          </nav>
        </div>
      </div>
    </IonContent>
  </IonPage>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { RouterLink, RouterView, useRoute, useRouter } from 'vue-router';
import { IonContent, IonIcon, IonPage } from '@ionic/vue';
import {
  barChartOutline,
  cardOutline,
  gridOutline,
  menuOutline,
  peopleOutline,
  calendarOutline
} from 'ionicons/icons';
import Sidebar from '@/components/dashboard/Sidebar.vue';
import Topbar from '@/components/dashboard/Topbar.vue';
import { useAuth } from '@/composables/useAuth';

const route = useRoute();
const router = useRouter();
const { session, logout } = useAuth();

const pageTitle = computed(() => {
  const title = route.path.split('/').filter(Boolean).at(-1) ?? 'dashboard';
  return title.replaceAll('-', ' ').replace(/\b\w/g, (char) => char.toUpperCase());
});

const mobileItems = computed(() => {
  if (session.value?.role === 'super_admin') {
    return [
      { label: 'Home', to: '/super-admin/dashboard', icon: gridOutline },
      { label: 'Schools', to: '/super-admin/schools', icon: peopleOutline },
      { label: 'Audit', to: '/super-admin/schools', icon: barChartOutline },
      { label: 'Settings', to: '/super-admin/schools', icon: menuOutline },
      { label: 'More', to: '/super-admin/schools', icon: menuOutline }
    ];
  }

  if (session.value?.role === 'accountant') {
    return [
      { label: 'Home', to: '/accountant/dashboard', icon: gridOutline },
      { label: 'Fees', to: '/accountant/fees', icon: cardOutline },
      { label: 'Reports', to: '/accountant/fees', icon: barChartOutline },
      { label: 'Settings', to: '/accountant/dashboard', icon: menuOutline },
      { label: 'More', to: '/accountant/dashboard', icon: menuOutline }
    ];
  }

  if (session.value?.role === 'teacher') {
    return [
      { label: 'Home', to: '/teacher/dashboard', icon: gridOutline },
      { label: 'Classes', to: '/teacher/classes', icon: peopleOutline },
      { label: 'Attend', to: '/teacher/attendance', icon: calendarOutline },
      { label: 'Results', to: '/teacher/results', icon: barChartOutline },
      { label: 'More', to: '/teacher/dashboard', icon: menuOutline }
    ];
  }

  if (session.value?.role === 'parent') {
    return [
      { label: 'Home', to: '/parent/dashboard', icon: gridOutline },
      { label: 'Children', to: '/parent/children', icon: peopleOutline },
      { label: 'Fees', to: '/parent/fees', icon: cardOutline },
      { label: 'Results', to: '/parent/results', icon: barChartOutline },
      { label: 'More', to: '/parent/dashboard', icon: menuOutline }
    ];
  }

  if (session.value?.role === 'student') {
    return [
      { label: 'Home', to: '/student/dashboard', icon: gridOutline },
      { label: 'Attend', to: '/student/attendance', icon: calendarOutline },
      { label: 'Results', to: '/student/results', icon: barChartOutline },
      { label: 'Settings', to: '/student/dashboard', icon: menuOutline },
      { label: 'More', to: '/student/dashboard', icon: menuOutline }
    ];
  }

  return [
    { label: 'Home', to: '/admin/dashboard', icon: gridOutline },
    { label: 'Students', to: '/admin/students', icon: peopleOutline },
    { label: 'Attend', to: '/admin/attendance', icon: calendarOutline },
    { label: 'Fees', to: '/admin/fees', icon: cardOutline },
    { label: 'More', to: '/admin/analytics', icon: menuOutline }
  ];
});

async function handleLogout() {
  await logout();
  router.replace('/auth/login');
}
</script>
