<template>
  <div class="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
    <div class="overflow-x-auto">
      <table class="min-w-full divide-y divide-slate-200 text-sm">
        <thead class="bg-slate-50/90">
          <slot name="head" />
        </thead>
        <tbody class="divide-y divide-slate-100 bg-white [&>tr:hover]:bg-emerald-50/30">
          <slot />
        </tbody>
      </table>
    </div>
  </div>
</template>
