<script setup>
import { RouterLink } from 'vue-router'
import AppIcon from './AppIcon.vue'
import ImpactBadge from './ImpactBadge.vue'

defineProps({
  task: {
    type: Object,
    required: true,
  },
  showCategory: {
    type: Boolean,
    default: true,
  },
  allowDelete: {
    type: Boolean,
    default: true,
  },
  allowEdit: {
    type: Boolean,
    default: true,
  },
})

const emit = defineEmits(['toggle', 'delete'])
</script>

<template>
  <article
    class="flex items-start justify-between gap-3 rounded-lg border border-[#272c3a] bg-[#161922] p-4 transition-colors hover:border-[#343b4e]"
  >
    <div class="flex min-w-0 flex-1 items-start gap-3.5">
      <div class="pt-0.5">
        <input
          :id="`task-check-${task.id}`"
          type="checkbox"
          :checked="task.completed"
          :aria-label="`Mark '${task.title}' as ${task.completed ? 'incomplete' : 'completed'}`"
          class="h-4 w-4 cursor-pointer rounded border-[#374151] bg-[#0f1117] accent-[#3b82f6]"
          @change="emit('toggle', task.id)"
        />
      </div>

      <div class="min-w-0 flex-1">
        <RouterLink
          :to="{ name: 'task-detail', params: { id: task.id } }"
          class="group block space-y-1"
        >
          <div class="flex flex-wrap items-center gap-2">
            <h3
              class="text-sm font-semibold transition-colors group-hover:text-[#60a5fa]"
              :class="task.completed ? 'text-[#6b7280] line-through' : 'text-[#f3f4f6]'"
            >
              {{ task.title }}
            </h3>
            <span
              v-if="task.isCustom"
              class="rounded border border-[#272c3a] bg-[#1d212d] px-1.5 py-0.5 text-[11px] font-medium text-[#9ca3af]"
            >
              Custom
            </span>
          </div>
          <p
            class="text-xs leading-relaxed"
            :class="task.completed ? 'text-[#6b7280]' : 'text-[#9ca3af]'"
          >
            {{ task.summary }}
          </p>
        </RouterLink>
      </div>
    </div>

    <div class="flex shrink-0 items-center gap-2">
      <span
        v-if="showCategory"
        class="hidden rounded border border-[#272c3a] bg-[#1d212d] px-2 py-0.5 text-xs text-[#9ca3af] sm:inline-flex"
      >
        {{ task.category }}
      </span>

      <ImpactBadge :impact="task.impact" />

      <RouterLink
        v-if="allowEdit && task.isCustom"
        :to="{ name: 'edit-task', params: { id: task.id } }"
        :aria-label="`Edit custom task '${task.title}'`"
        title="Edit custom task"
        class="rounded p-1.5 text-[#9ca3af] transition-colors hover:bg-[#1d212d] hover:text-[#f3f4f6]"
      >
        <AppIcon name="edit" :size="15" />
      </RouterLink>

      <button
        v-if="allowDelete && task.isCustom"
        type="button"
        :aria-label="`Delete custom task '${task.title}'`"
        title="Delete custom task"
        class="rounded p-1.5 text-[#9ca3af] transition-colors hover:bg-[#2a1518] hover:text-[#f87171]"
        @click="emit('delete', task)"
      >
        <AppIcon name="trash" :size="15" />
      </button>

      <RouterLink
        :to="{ name: 'task-detail', params: { id: task.id } }"
        :aria-label="`View details for '${task.title}'`"
        class="rounded p-1.5 text-[#6b7280] transition-colors hover:bg-[#1d212d] hover:text-[#f3f4f6]"
      >
        <AppIcon name="chevron-right" :size="16" />
      </RouterLink>
    </div>
  </article>
</template>
