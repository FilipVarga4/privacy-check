<script setup>
import { RouterLink } from 'vue-router'
import AppIcon from './AppIcon.vue'

defineProps({
  score: {
    type: Number,
    required: true,
  },
  completedCount: {
    type: Number,
    required: true,
  },
  totalCount: {
    type: Number,
    required: true,
  },
})

const navItems = [
  { to: '/', label: 'Dashboard' },
  { to: '/audit', label: 'Audit Checklist' },
  { to: '/add', label: 'Add Task' },
]
</script>

<template>
  <header class="sticky top-0 z-30 border-b border-[#272c3a] bg-[#13161e]">
    <div
      class="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6"
    >
      <RouterLink
        to="/"
        class="flex items-center gap-2.5 text-sm font-semibold tracking-tight text-[#f3f4f6] transition-colors hover:text-white"
      >
        <span
          class="flex h-8 w-8 items-center justify-center rounded-md border border-[#272c3a] bg-[#161922] text-[#3b82f6]"
        >
          <AppIcon name="shield" :size="18" />
        </span>
        <span>PrivacyCheck</span>
      </RouterLink>

      <nav aria-label="Main navigation" class="flex items-center gap-1 sm:gap-2">
        <RouterLink
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          class="rounded-md px-3 py-1.5 text-sm font-medium transition-colors"
          active-class="bg-[#1d212d] text-[#f3f4f6] border border-[#272c3a]"
          :class="
            $route.path === item.to ||
            (item.to === '/audit' && $route.path.startsWith('/audit/'))
              ? 'border border-[#272c3a] bg-[#1d212d] text-[#f3f4f6]'
              : 'border border-transparent text-[#9ca3af] hover:bg-[#1a1e29] hover:text-[#f3f4f6]'
          "
        >
          {{ item.label }}
        </RouterLink>
      </nav>

      <div
        class="flex items-center gap-3 rounded-md border border-[#272c3a] bg-[#161922] px-3 py-1.5 text-xs text-[#9ca3af]"
      >
        <span>
          Score:
          <strong class="tabular-nums font-semibold text-[#f3f4f6]">{{ score }}%</strong>
        </span>
        <span class="h-3 w-px bg-[#272c3a]" aria-hidden="true"></span>
        <span class="tabular-nums">{{ completedCount }}/{{ totalCount }} done</span>
      </div>
    </div>
  </header>
</template>
