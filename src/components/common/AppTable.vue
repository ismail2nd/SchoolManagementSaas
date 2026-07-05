<template>
  <div class="overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-sm shadow-slate-900/[0.03]">
    <div class="overflow-x-auto">
      <table class="min-w-full divide-y divide-slate-200 text-sm">
        <thead class="bg-slate-50/95">
          <slot name="head" />
        </thead>
        <tbody class="divide-y divide-slate-100 bg-white [&>tr]:transition [&>tr:hover]:bg-emerald-50/40">
          <slot />
        </tbody>
      </table>
    </div>
  </div>
</template>
