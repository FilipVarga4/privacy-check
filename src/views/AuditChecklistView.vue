<script setup>
import { computed, ref, watch } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import AppIcon from '../components/AppIcon.vue'
import ChecklistFilters from '../components/ChecklistFilters.vue'
import ConfirmDialog from '../components/ConfirmDialog.vue'
import TaskItem from '../components/TaskItem.vue'
import { CATEGORIES, IMPACT_WEIGHTS } from '../data/defaultTasks'
import { useAuditStore } from '../stores/auditStore'

const route = useRoute()
const router = useRouter()
const store = useAuditStore()

function resolveInitialCategory(rawCategory) {
  return typeof rawCategory === 'string' && CATEGORIES.includes(rawCategory) ? rawCategory : 'All'
}

const searchQuery = ref('')
const selectedCategory = ref(resolveInitialCategory(route.query.category))
const selectedStatus = ref('All')
const selectedImpact = ref('All')
const sortBy = ref('default')
const pendingDelete = ref(null)

watch(
  () => route.query.category,
  (nextCategory) => {
    selectedCategory.value = resolveInitialCategory(nextCategory)
  }
)

watch(selectedCategory, (nextCategory) => {
  const currentQueryCategory =
    typeof route.query.category === 'string' ? route.query.category : 'All'
  if (nextCategory === 'All' && route.query.category) {
    const rest = { ...route.query }
    delete rest.category
    router.replace({ query: rest })
  } else if (nextCategory !== 'All' && currentQueryCategory !== nextCategory) {
    router.replace({ query: { ...route.query, category: nextCategory } })
  }
})

const categoryCounts = computed(() => {
  const counts = {}
  for (const cat of CATEGORIES) {
    counts[cat] = store.tasks.filter((task) => task.category === cat).length
  }
  return counts
})

const filteredTasks = computed(() => {
  const query = searchQuery.value.trim().toLowerCase()

  const matches = store.tasks.filter((task) => {
    if (selectedCategory.value !== 'All' && task.category !== selectedCategory.value) {
      return false
    }
    if (selectedStatus.value === 'Completed' && !task.completed) {
      return false
    }
    if (selectedStatus.value === 'Incomplete' && task.completed) {
      return false
    }
    if (selectedImpact.value !== 'All' && task.impact !== selectedImpact.value) {
      return false
    }
    if (query) {
      const toolText = task.tools.map((tool) => tool.name).join(' ')
      const haystack = `${task.title} ${task.summary} ${task.risk} ${toolText}`.toLowerCase()
      if (!haystack.includes(query)) {
        return false
      }
    }
    return true
  })

  if (sortBy.value === 'default') {
    return matches
  }

  return matches.slice().sort((a, b) => {
    if (sortBy.value === 'impact-desc') {
      return (IMPACT_WEIGHTS[b.impact] || 1) - (IMPACT_WEIGHTS[a.impact] || 1)
    }
    if (sortBy.value === 'impact-asc') {
      return (IMPACT_WEIGHTS[a.impact] || 1) - (IMPACT_WEIGHTS[b.impact] || 1)
    }
    if (sortBy.value === 'incomplete-first') {
      const statusDiff = Number(a.completed) - Number(b.completed)
      if (statusDiff !== 0) return statusDiff
      return (IMPACT_WEIGHTS[b.impact] || 1) - (IMPACT_WEIGHTS[a.impact] || 1)
    }
    if (sortBy.value === 'title-asc') {
      return a.title.localeCompare(b.title)
    }
    return 0
  })
})

function clearFilters() {
  searchQuery.value = ''
  selectedCategory.value = 'All'
  selectedStatus.value = 'All'
  selectedImpact.value = 'All'
  sortBy.value = 'default'
}

function requestDelete(task) {
  pendingDelete.value = task
}

function confirmDelete() {
  if (pendingDelete.value) {
    store.deleteCustomTask(pendingDelete.value.id)
    pendingDelete.value = null
  }
}
</script>

<template>
  <div class="space-y-6">
    <div class="flex flex-wrap items-center justify-between gap-4">
      <div>
        <h1 class="text-xl font-semibold tracking-tight text-[#f3f4f6]">Audit Checklist</h1>
        <p class="mt-1 text-sm text-[#9ca3af]">
          Review security controls, mark completed items, or open any task for step-by-step
          instructions.
        </p>
      </div>

      <RouterLink
        to="/add"
        class="inline-flex items-center gap-1.5 rounded-md bg-[#3b82f6] px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-[#2563eb]"
      >
        <AppIcon name="plus" :size="15" />
        <span>Add Custom Task</span>
      </RouterLink>
    </div>

    <ChecklistFilters
      v-model:search="searchQuery"
      v-model:category="selectedCategory"
      v-model:status="selectedStatus"
      v-model:impact="selectedImpact"
      v-model:sort-by="sortBy"
      :categories="CATEGORIES"
      :category-counts="categoryCounts"
      :total-count="store.totalTasks"
      :filtered-count="filteredTasks.length"
      @clear="clearFilters"
    />

    <div v-if="filteredTasks.length > 0" class="space-y-2.5">
      <TaskItem
        v-for="task in filteredTasks"
        :key="task.id"
        :task="task"
        @toggle="store.toggleTask"
        @delete="requestDelete"
      />
    </div>

    <div
      v-else
      class="flex flex-col items-center justify-center gap-3 rounded-lg border border-[#272c3a] bg-[#161922] p-8 text-center"
    >
      <p class="text-sm font-medium text-[#f3f4f6]">No tasks match your current filters.</p>
      <p class="text-xs text-[#9ca3af]">
        Try clearing the search query or changing the category, status, or impact filters.
      </p>
      <button
        type="button"
        class="rounded-md border border-[#272c3a] bg-[#1d212d] px-3.5 py-1.5 text-xs font-medium text-[#d1d5db] transition-colors hover:bg-[#232836] hover:text-white"
        @click="clearFilters"
      >
        Reset Filters
      </button>
    </div>

    <ConfirmDialog
      :open="Boolean(pendingDelete)"
      title="Delete custom task?"
      :message="
        pendingDelete
          ? `Remove '${pendingDelete.title}' from your audit checklist? This action cannot be undone.`
          : ''
      "
      confirm-label="Delete Task"
      :danger="true"
      @confirm="confirmDelete"
      @cancel="pendingDelete = null"
    />
  </div>
</template>
