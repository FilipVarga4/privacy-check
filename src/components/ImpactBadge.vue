<script setup>
import { computed } from 'vue'
import { IMPACT_WEIGHTS } from '../data/defaultTasks'

const props = defineProps({
  impact: {
    type: String,
    required: true,
  },
  showWeight: {
    type: Boolean,
    default: false,
  },
})

const badgeClasses = computed(() => {
  if (props.impact === 'High') {
    return 'bg-[#2a1518] text-[#f87171] border-[#4a2228]'
  }
  if (props.impact === 'Medium') {
    return 'bg-[#282012] text-[#fbbf24] border-[#44351b]'
  }
  return 'bg-[#13261d] text-[#4ade80] border-[#1f4030]'
})

const weight = computed(() => IMPACT_WEIGHTS[props.impact] || 1)
</script>

<template>
  <span
    class="inline-flex items-center gap-1 rounded border px-2 py-0.5 text-xs font-medium"
    :class="badgeClasses"
  >
    <span>{{ impact }}</span>
    <span v-if="showWeight" class="tabular-nums opacity-85">
      &middot; {{ weight }} {{ weight === 1 ? 'pt' : 'pts' }}
    </span>
  </span>
</template>
