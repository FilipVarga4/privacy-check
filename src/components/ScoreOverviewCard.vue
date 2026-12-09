<script setup>
import { computed } from 'vue'
import AppIcon from './AppIcon.vue'

const props = defineProps({
  score: {
    type: Number,
    required: true,
  },
  status: {
    type: Object,
    required: true,
  },
  earnedWeight: {
    type: Number,
    required: true,
  },
  totalWeight: {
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

const emit = defineEmits(['reset'])

const radius = 44
const circumference = 2 * Math.PI * radius

const dashOffset = computed(() => {
  const clamped = Math.max(0, Math.min(100, props.score))
  return circumference * (1 - clamped / 100)
})

const strokeColor = computed(() => {
  switch (props.status?.tone) {
    case 'danger':
      return '#ef4444'
    case 'warning':
      return '#eab308'
    case 'success':
      return '#22c55e'
    default:
      return '#3b82f6'
  }
})

const statusPillClasses = computed(() => {
  switch (props.status?.tone) {
    case 'danger':
      return 'bg-[#2a1518] text-[#f87171] border-[#4a2228]'
    case 'warning':
      return 'bg-[#282012] text-[#fbbf24] border-[#44351b]'
    case 'success':
      return 'bg-[#13261d] text-[#4ade80] border-[#1f4030]'
    default:
      return 'bg-[#172236] text-[#60a5fa] border-[#263b5e]'
  }
})
</script>

<template>
  <section
    aria-label="Security score overview"
    class="rounded-lg border border-[#272c3a] bg-[#161922] p-5 sm:p-6"
  >
    <div class="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
      <div class="flex items-center gap-5">
        <div class="relative flex h-28 w-28 shrink-0 items-center justify-center">
          <svg class="h-28 w-28 -rotate-90" viewBox="0 0 104 104" aria-hidden="true">
            <circle
              cx="52"
              cy="52"
              :r="radius"
              fill="none"
              stroke="#232836"
              stroke-width="8"
            />
            <circle
              v-if="score > 0"
              cx="52"
              cy="52"
              :r="radius"
              fill="none"
              :stroke="strokeColor"
              stroke-width="8"
              stroke-linecap="round"
              :stroke-dasharray="circumference"
              :stroke-dashoffset="dashOffset"
              class="transition-all duration-300"
            />
          </svg>
          <div class="absolute inset-0 flex flex-col items-center justify-center">
            <span class="tabular-nums text-2xl font-semibold text-[#f3f4f6]">{{ score }}%</span>
            <span class="text-[11px] uppercase tracking-wider text-[#6b7280]">Score</span>
          </div>
        </div>

        <div class="space-y-2">
          <div class="flex flex-wrap items-center gap-2.5">
            <h2 class="text-base font-semibold text-[#f3f4f6]">Overall Security Score</h2>
            <span
              class="inline-flex items-center rounded border px-2 py-0.5 text-xs font-medium"
              :class="statusPillClasses"
            >
              {{ status.label }}
            </span>
          </div>
          <p class="max-w-lg text-sm text-[#9ca3af]">
            Weighted by task impact: High (3 pts), Medium (2 pts), and Low (1 pt). Complete
            high-impact controls first to reduce exposure fastest.
          </p>
          <div class="flex flex-wrap items-center gap-4 pt-1 text-xs text-[#9ca3af]">
            <span>
              Tasks completed:
              <strong class="tabular-nums font-medium text-[#f3f4f6]">
                {{ completedCount }} / {{ totalCount }}
              </strong>
            </span>
            <span>
              Weighted points:
              <strong class="tabular-nums font-medium text-[#f3f4f6]">
                {{ earnedWeight }} / {{ totalWeight }}
              </strong>
            </span>
          </div>
        </div>
      </div>

      <div class="flex shrink-0 items-center sm:self-start">
        <button
          type="button"
          :disabled="completedCount === 0"
          class="inline-flex items-center gap-2 rounded-md border border-[#272c3a] bg-[#1d212d] px-3.5 py-2 text-xs font-medium text-[#d1d5db] transition-colors hover:border-[#374151] hover:bg-[#232836] hover:text-white disabled:cursor-not-allowed disabled:opacity-45"
          @click="emit('reset')"
        >
          <AppIcon name="reset" :size="15" />
          <span>Reset Progress</span>
        </button>
      </div>
    </div>
  </section>
</template>
