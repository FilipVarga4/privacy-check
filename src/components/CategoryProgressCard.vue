<script setup>
import { computed } from 'vue'
import AppIcon from './AppIcon.vue'

const props = defineProps({
  stat: {
    type: Object,
    required: true,
  },
})

const emit = defineEmits(['select'])

const iconName = computed(() => props.stat.category.toLowerCase())

const barColorClass = computed(() => {
  if (props.stat.score >= 90) return 'bg-[#22c55e]'
  if (props.stat.score >= 60) return 'bg-[#3b82f6]'
  if (props.stat.score >= 30) return 'bg-[#eab308]'
  return 'bg-[#6b7280]'
})
</script>

<template>
  <button
    type="button"
    class="group flex w-full flex-col gap-3 rounded-lg border border-[#272c3a] bg-[#161922] p-4 text-left transition-colors hover:border-[#3b4254] hover:bg-[#1a1e29]"
    @click="emit('select', stat.category)"
  >
    <div class="flex items-center justify-between gap-2">
      <div class="flex items-center gap-2.5">
        <span
          class="flex h-8 w-8 items-center justify-center rounded-md border border-[#272c3a] bg-[#1d212d] text-[#9ca3af] transition-colors group-hover:text-[#f3f4f6]"
        >
          <AppIcon :name="iconName" :size="16" />
        </span>
        <div>
          <h3 class="text-sm font-semibold text-[#f3f4f6]">{{ stat.category }}</h3>
          <p class="tabular-nums text-xs text-[#9ca3af]">
            {{ stat.completed }} of {{ stat.total }} completed
          </p>
        </div>
      </div>
      <span class="tabular-nums text-sm font-semibold text-[#f3f4f6]">{{ stat.score }}%</span>
    </div>

    <div class="h-1.5 w-full overflow-hidden rounded-full bg-[#232836]">
      <div
        class="h-full rounded-full transition-all duration-300"
        :class="barColorClass"
        :style="{ width: `${stat.score}%` }"
      ></div>
    </div>
  </button>
</template>
