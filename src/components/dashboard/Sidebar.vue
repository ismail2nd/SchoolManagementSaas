<template>
  <aside class="hidden w-64 shrink-0 border-r border-white/10 bg-ink text-white lg:block">
    <div class="flex h-full flex-col">
      <div class="border-b border-white/10 px-5 py-4">
        <div class="flex items-center gap-3">
          <div class="flex h-10 w-10 items-center justify-center rounded-lg bg-palm text-sm font-black text-white ring-1 ring-white/15">
            {{ schoolConfig.initials }}
          </div>
          <div>
            <h1 class="text-base font-black tracking-tight text-white">{{ schoolConfig.shortName }}</h1>
            <p class="text-xs font-semibold uppercase tracking-wide text-slate-400">School portal</p>
          </div>
        </div>
      </div>

      <nav class="flex-1 space-y-7 overflow-y-auto px-3 py-5">
        <section v-for="group in groups" :key="group.label">
          <p class="px-3 text-[11px] font-black uppercase tracking-wide text-slate-500">{{ group.label }}</p>
          <div class="mt-2 space-y-1">
            <RouterLink
              v-for="item in group.items"
              :key="item.to"
              :to="item.to"
              class="flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-bold text-slate-300 transition hover:bg-white/10 hover:text-white"
              active-class="!bg-[#1f2d46] !text-white"
            >
              <IonIcon :icon="item.icon" class="h-4.5 w-4.5 text-slate-400" />
              <span>{{ item.label }}</span>
            </RouterLink>
          </div>
        </section>
      </nav>

      <div class="border-t border-white/10 p-4">
        <div class="rounded-lg bg-white/5 p-3">
          <p class="text-xs font-black text-white">Term 1 - 2025/26</p>
          <p class="mt-1 text-xs font-semibold text-slate-400">14 weeks in progress</p>
        </div>
      </div>
    </div>
  </aside>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { RouterLink } from 'vue-router';
import { IonIcon } from '@ionic/vue';
import {
  bookOutline,
  businessOutline,
  cardOutline,
  calendarOutline,
  documentTextOutline,
  gridOutline,
  peopleOutline,
  personOutline,
  ribbonOutline,
  schoolOutline,
  settingsOutline,
  shieldCheckmarkOutline,
  statsChartOutline,
  notificationsOutline
} from 'ionicons/icons';
import type { AuthSession } from '@/types/auth';
import { schoolConfig } from '@/config/school';

const props = defineProps<{
  session: AuthSession | null;
}>();

type NavItem = {
  label: string;
  to: string;
  icon: string;
};

type NavGroup = {
  label: string;
  items: NavItem[];
};

const groups = computed<NavGroup[]>(() => {
  if (props.session?.role === 'super_admin') {
    return [
      {
        label: 'Platform',
        items: [
          { label: 'Dashboard', to: '/super-admin/dashboard', icon: gridOutline },
          { label: 'Schools', to: '/super-admin/schools', icon: businessOutline }
        ]
      }
    ];
  }

  if (props.session?.role === 'accountant') {
    return [
      {
        label: 'Finance',
        items: [
          { label: 'Dashboard', to: '/accountant/dashboard', icon: gridOutline },
          { label: 'Fees & Payments', to: '/accountant/fees', icon: cardOutline }
        ]
      }
    ];
  }

  if (props.session?.role === 'teacher') {
    return [
      {
        label: 'Teaching',
        items: [
          { label: 'Dashboard', to: '/teacher/dashboard', icon: gridOutline },
          { label: 'Classes', to: '/teacher/classes', icon: schoolOutline },
          { label: 'Attendance', to: '/teacher/attendance', icon: calendarOutline },
          { label: 'Results Entry', to: '/teacher/results', icon: ribbonOutline }
        ]
      }
    ];
  }

  if (props.session?.role === 'parent') {
    return [
      {
        label: 'Portal',
        items: [
          { label: 'Dashboard', to: '/parent/dashboard', icon: gridOutline },
          { label: 'Children', to: '/parent/children', icon: peopleOutline },
          { label: 'Fees', to: '/parent/fees', icon: cardOutline },
          { label: 'Results', to: '/parent/results', icon: ribbonOutline }
        ]
      }
    ];
  }

  if (props.session?.role === 'student') {
    return [
      {
        label: 'Student',
        items: [
          { label: 'Dashboard', to: '/student/dashboard', icon: gridOutline },
          { label: 'Attendance', to: '/student/attendance', icon: calendarOutline },
          { label: 'Results', to: '/student/results', icon: ribbonOutline }
        ]
      }
    ];
  }

  return [
    {
      label: 'Operations',
      items: [
        { label: 'Dashboard', to: '/admin/dashboard', icon: gridOutline },
        { label: 'Attendance', to: '/admin/attendance', icon: calendarOutline },
        { label: 'Fees & Payments', to: '/admin/fees', icon: cardOutline },
        { label: 'Notifications', to: '/admin/notifications', icon: notificationsOutline }
      ]
    },
    {
      label: 'People',
      items: [
        { label: 'Students', to: '/admin/students', icon: schoolOutline },
        { label: 'Teachers', to: '/admin/teachers', icon: personOutline },
        { label: 'Parents', to: '/admin/parents', icon: peopleOutline }
      ]
    },
    {
      label: 'Academics',
      items: [
        { label: 'Classes & Arms', to: '/admin/classes', icon: businessOutline },
        { label: 'Subjects', to: '/admin/subjects', icon: bookOutline },
        { label: 'Exams', to: '/admin/exams', icon: calendarOutline },
        { label: 'Results Entry', to: '/admin/results-entry', icon: documentTextOutline },
        { label: 'Report Cards', to: '/admin/report-cards', icon: ribbonOutline }
      ]
    },
    {
      label: 'System',
      items: [
        { label: 'Analytics', to: '/admin/analytics', icon: statsChartOutline },
        { label: 'Audit Logs', to: '/admin/audit-logs', icon: shieldCheckmarkOutline },
        { label: 'Settings', to: '/admin/settings', icon: settingsOutline }
      ]
    }
  ];
});
</script>
