<template>
  <aside class="hidden w-[17.5rem] shrink-0 bg-[#071527] p-3 text-white lg:block">
    <div class="flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0b1729] shadow-2xl shadow-slate-950/20">
      <div class="border-b border-white/10 px-4 py-4">
        <div class="flex items-center gap-3 rounded-xl bg-white/[0.04] p-2 ring-1 ring-white/10">
          <div class="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#22c55e] to-[#0f766e] text-sm font-black text-white shadow-lg shadow-emerald-950/30 ring-1 ring-white/20">
            {{ schoolConfig.initials }}
          </div>
          <div class="min-w-0">
            <h1 class="text-base font-black tracking-tight text-white">{{ schoolConfig.shortName }}</h1>
            <p class="truncate text-xs font-semibold text-slate-400">Multi-school operating system</p>
          </div>
        </div>
      </div>

      <nav class="flex-1 space-y-5 overflow-y-auto px-3 py-4">
        <section v-for="group in groups" :key="group.label">
          <p class="px-3 text-[11px] font-black uppercase text-slate-500">{{ group.label }}</p>
          <div class="mt-2 space-y-1">
            <RouterLink
              v-for="item in group.items"
              :key="item.to"
              :to="item.to"
              class="group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-bold text-slate-300 transition hover:bg-white/[0.07] hover:text-white"
              active-class="router-link-active !bg-white !text-[#071527] shadow-lg shadow-slate-950/20"
            >
              <span class="absolute inset-y-2 left-0 hidden w-1 rounded-r-full bg-[#22c55e] group-[.router-link-active]:block" />
              <span class="flex h-8 w-8 items-center justify-center rounded-lg bg-white/[0.06] text-slate-400 ring-1 ring-white/10 group-hover:text-white group-[.router-link-active]:bg-[#e9fdf4] group-[.router-link-active]:text-[#0f766e] group-[.router-link-active]:ring-emerald-100">
                <IonIcon :icon="item.icon" class="h-4.5 w-4.5" />
              </span>
              <span class="truncate">{{ item.label }}</span>
            </RouterLink>
          </div>
        </section>
      </nav>

      <div class="border-t border-white/10 p-3">
        <div class="rounded-xl bg-gradient-to-br from-white/[0.08] to-white/[0.03] p-4 ring-1 ring-white/10">
          <div class="flex items-center justify-between gap-3">
            <div>
              <p class="text-xs font-black text-white">Term 1 - 2025/26</p>
              <p class="mt-1 text-xs font-semibold text-slate-400">Week 6 of 14</p>
            </div>
            <span class="rounded-full bg-emerald-400/15 px-2 py-1 text-[10px] font-black text-emerald-200">LIVE</span>
          </div>
          <div class="mt-3 h-2 rounded-full bg-white/10">
            <div class="h-full w-[43%] rounded-full bg-gradient-to-r from-[#22c55e] to-[#fbbf24]" />
          </div>
          <p class="mt-3 text-xs font-semibold leading-5 text-slate-300">
            Attendance, billing, and results are ready for today.
          </p>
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
  idCardOutline,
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
        { label: 'Parents', to: '/admin/parents', icon: peopleOutline },
        { label: 'ID Cards', to: '/admin/id-cards', icon: idCardOutline }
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
