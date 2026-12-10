<script setup>
import { RouterLink, useRouter } from 'vue-router'
import AppIcon from '../components/AppIcon.vue'
import TaskForm from '../components/TaskForm.vue'
import { useAuditStore } from '../stores/auditStore'

const router = useRouter()
const store = useAuditStore()

function handleCreate(payload) {
  const created = store.addCustomTask(payload)
  router.push({ name: 'task-detail', params: { id: created.id } })
}
</script>

<template>
  <div class="mx-auto max-w-2xl space-y-6">
    <div>
      <RouterLink
        to="/audit"
        class="inline-flex items-center gap-1.5 text-xs font-medium text-[#9ca3af] transition-colors hover:text-[#f3f4f6]"
      >
        <AppIcon name="arrow-left" :size="14" />
        <span>Back to Audit Checklist</span>
      </RouterLink>

      <h1 class="mt-3 text-xl font-semibold tracking-tight text-[#f3f4f6]">
        Add Custom Security Task
      </h1>
      <p class="mt-1 text-sm text-[#9ca3af]">
        Define your own privacy or security control. Custom tasks contribute to your weighted score
        and are stored locally in your browser.
      </p>
    </div>

    <TaskForm submit-label="Save Custom Task" cancel-to="/audit" @submit="handleCreate" />
  </div>
</template>
