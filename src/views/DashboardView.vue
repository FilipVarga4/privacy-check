<script setup>
import { ref } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import AppIcon from '../components/AppIcon.vue'
import CategoryProgressCard from '../components/CategoryProgressCard.vue'
import ConfirmDialog from '../components/ConfirmDialog.vue'
import DataTransferPanel from '../components/DataTransferPanel.vue'
import ScoreOverviewCard from '../components/ScoreOverviewCard.vue'
import TaskItem from '../components/TaskItem.vue'
import { useAuditStore } from '../stores/auditStore'

const router = useRouter()
const store = useAuditStore()
const showResetDialog = ref(false)
const transferFeedback = ref(null)

function openCategory(category) {
  router.push({ name: 'audit', query: { category } })
}

function confirmReset() {
  store.resetProgress()
  showResetDialog.value = false
}

function handleExport() {
  const data = store.exportAuditData()
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  const dateStamp = new Date().toISOString().slice(0, 10)
  link.href = url
  link.download = `privacy-check-backup-${dateStamp}.json`
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
  transferFeedback.value = {
    type: 'success',
    message: 'Audit backup exported as JSON.',
  }
}

function handleImport(jsonText) {
  const result = store.importAuditData(jsonText)
  if (result.ok) {
    const taskLabel = result.customCount === 1 ? 'task' : 'tasks'
    transferFeedback.value = {
      type: 'success',
      message: `Imported backup: ${result.completedCount} completed, ${result.customCount} custom ${taskLabel}.`,
    }
  } else {
    transferFeedback.value = {
      type: 'error',
      message: result.error,
    }
  }
}
</script>

<template>
  <div class="space-y-8">
    <div class="flex flex-wrap items-center justify-between gap-4">
      <div>
        <h1 class="text-xl font-semibold tracking-tight text-[#f3f4f6]">Security Overview</h1>
        <p class="mt-1 text-sm text-[#9ca3af]">
          Track your digital privacy posture across accounts, network, devices, and backups.
        </p>
      </div>

      <div class="flex items-center gap-2.5">
        <RouterLink
          to="/add"
          class="inline-flex items-center gap-1.5 rounded-md border border-[#272c3a] bg-[#1d212d] px-3.5 py-2 text-xs font-medium text-[#d1d5db] transition-colors hover:bg-[#232836] hover:text-white"
        >
          <AppIcon name="plus" :size="15" />
          <span>Add Custom Task</span>
        </RouterLink>

        <RouterLink
          to="/audit"
          class="inline-flex items-center gap-1.5 rounded-md bg-[#3b82f6] px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-[#2563eb]"
        >
          <span>Open Full Checklist</span>
          <AppIcon name="chevron-right" :size="15" />
        </RouterLink>
      </div>
    </div>

    <ScoreOverviewCard
      :score="store.securityScore"
      :status="store.scoreStatus"
      :earned-weight="store.earnedWeight"
      :total-weight="store.totalWeight"
      :completed-count="store.completedCount"
      :total-count="store.totalTasks"
      @reset="showResetDialog = true"
    />

    <section aria-labelledby="category-breakdown-heading" class="space-y-3.5">
      <div class="flex items-center justify-between">
        <h2 id="category-breakdown-heading" class="text-base font-semibold text-[#f3f4f6]">
          Category Breakdown
        </h2>
        <span class="text-xs text-[#6b7280]">Select a category to filter checklist</span>
      </div>

      <div class="grid gap-3.5 sm:grid-cols-2">
        <CategoryProgressCard
          v-for="stat in store.categoryStats"
          :key="stat.category"
          :stat="stat"
          @select="openCategory"
        />
      </div>
    </section>

    <section aria-labelledby="recommended-actions-heading" class="space-y-3.5">
      <div class="flex items-center justify-between">
        <div>
          <h2 id="recommended-actions-heading" class="text-base font-semibold text-[#f3f4f6]">
            Top Recommended Actions
          </h2>
          <p class="mt-0.5 text-xs text-[#9ca3af]">
            Highest-impact incomplete tasks prioritized to raise your security score.
          </p>
        </div>

        <RouterLink
          to="/audit"
          class="text-xs font-medium text-[#60a5fa] transition-colors hover:text-[#93c5fd]"
        >
          View all tasks
        </RouterLink>
      </div>

      <div v-if="store.recommendedTasks.length > 0" class="space-y-2.5">
        <TaskItem
          v-for="task in store.recommendedTasks"
          :key="task.id"
          :task="task"
          :allow-delete="false"
          :allow-edit="false"
          @toggle="store.toggleTask"
        />
      </div>

      <div
        v-else
        class="flex flex-col items-center justify-center gap-2 rounded-lg border border-[#1f4030] bg-[#13261d] p-6 text-center"
      >
        <span class="flex h-9 w-9 items-center justify-center rounded-full bg-[#1f4030] text-[#4ade80]">
          <AppIcon name="check" :size="18" />
        </span>
        <h3 class="text-sm font-semibold text-[#f3f4f6]">All audit tasks completed</h3>
        <p class="max-w-md text-xs text-[#9ca3af]">
          Every default and custom task in your checklist is marked complete. You can add custom
          tasks or review individual guides in the checklist.
        </p>
      </div>
    </section>

    <DataTransferPanel
      :feedback="transferFeedback"
      @export="handleExport"
      @import="handleImport"
      @dismiss-feedback="transferFeedback = null"
    />

    <ConfirmDialog
      :open="showResetDialog"
      title="Reset audit progress?"
      message="This will mark all default and custom tasks as incomplete. Your custom tasks will be preserved."
      confirm-label="Reset Progress"
      :danger="true"
      @confirm="confirmReset"
      @cancel="showResetDialog = false"
    />
  </div>
</template>
