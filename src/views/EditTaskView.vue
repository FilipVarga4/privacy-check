<script setup>
import { computed } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import AppIcon from '../components/AppIcon.vue'
import TaskForm from '../components/TaskForm.vue'
import { useAuditStore } from '../stores/auditStore'

const route = useRoute()
const router = useRouter()
const store = useAuditStore()

const task = computed(() => store.getTaskById(route.params.id))

function handleUpdate(payload) {
  if (!task.value || !task.value.isCustom) return
  store.updateCustomTask(task.value.id, payload)
  router.push({ name: 'task-detail', params: { id: task.value.id } })
}
</script>

<template>
  <div class="mx-auto max-w-2xl space-y-6">
    <div>
      <RouterLink
        :to="
          task && task.isCustom
            ? { name: 'task-detail', params: { id: task.id } }
            : { name: 'audit' }
        "
        class="inline-flex items-center gap-1.5 text-xs font-medium text-[#9ca3af] transition-colors hover:text-[#f3f4f6]"
      >
        <AppIcon name="arrow-left" :size="14" />
        <span>{{ task && task.isCustom ? 'Back to Task Detail' : 'Back to Audit Checklist' }}</span>
      </RouterLink>
    </div>

    <div
      v-if="!task || !task.isCustom"
      class="flex flex-col items-center justify-center gap-3 rounded-lg border border-[#272c3a] bg-[#161922] p-8 text-center"
    >
      <h1 class="text-base font-semibold text-[#f3f4f6]">Custom task not found</h1>
      <p class="text-sm text-[#9ca3af]">
        Only custom tasks can be edited, or this task may have been removed.
      </p>
      <RouterLink
        to="/audit"
        class="rounded-md bg-[#3b82f6] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#2563eb]"
      >
        Return to Checklist
      </RouterLink>
    </div>

    <template v-else>
      <div>
        <h1 class="text-xl font-semibold tracking-tight text-[#f3f4f6]">
          Edit Custom Security Task
        </h1>
        <p class="mt-1 text-sm text-[#9ca3af]">
          Update the task details, impact weight, steps, or recommended tools.
        </p>
      </div>

      <TaskForm
        :key="task.id"
        :initial-task="task"
        submit-label="Save Changes"
        :cancel-to="{ name: 'task-detail', params: { id: task.id } }"
        @submit="handleUpdate"
      />
    </template>
  </div>
</template>
