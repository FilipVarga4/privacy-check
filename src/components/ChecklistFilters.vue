<script setup>
import { computed } from 'vue'
import AppIcon from './AppIcon.vue'

const props = defineProps({
  search: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    required: true,
  },
  status: {
    type: String,
    required: true,
  },
  impact: {
    type: String,
    required: true,
  },
  sortBy: {
    type: String,
    required: true,
  },
  categories: {
    type: Array,
    required: true,
  },
  categoryCounts: {
    type: Object,
    required: true,
  },
  totalCount: {
    type: Number,
    required: true,
  },
  filteredCount: {
    type: Number,
    required: true,
  },
})

const emit = defineEmits([
  'update:search',
  'update:category',
  'update:status',
  'update:impact',
  'update:sortBy',
  'clear',
])

const hasActiveFilters = computed(
  () =>
    props.search.trim() !== '' ||
    props.category !== 'All' ||
    props.status !== 'All' ||
    props.impact !== 'All' ||
    props.sortBy !== 'default'
)
</script>

<template>
  <section
    aria-label="Checklist filters"
    class="space-y-4 rounded-lg border border-[#272c3a] bg-[#161922] p-4"
  >
    <div class="grid gap-3 sm:grid-cols-2 lg:grid-cols-12">
      <div class="relative sm:col-span-2 lg:col-span-4">
        <label for="audit-search" class="sr-only">Search audit tasks</label>
        <span
          class="pointer-events-none absolute inset-y-0 left-3 flex items-center text-[#6b7280]"
        >
          <AppIcon name="search" :size="16" />
        </span>
        <input
          id="audit-search"
          type="text"
          :value="search"
          placeholder="Search tasks, risks, or tools..."
          class="w-full rounded-md border border-[#272c3a] bg-[#0f1117] py-2 pr-9 pl-9 text-sm text-[#f3f4f6] placeholder-[#6b7280] transition-colors focus:border-[#3b82f6] focus:outline-none"
          @input="emit('update:search', $event.target.value)"
        />
        <button
          v-if="search"
          type="button"
          aria-label="Clear search"
          class="absolute inset-y-0 right-2 flex items-center px-1 text-[#6b7280] hover:text-[#f3f4f6]"
          @click="emit('update:search', '')"
        >
          <AppIcon name="close" :size="15" />
        </button>
      </div>

      <div class="lg:col-span-2">
        <label for="status-filter" class="sr-only">Filter by completion status</label>
        <select
          id="status-filter"
          :value="status"
          class="w-full rounded-md border border-[#272c3a] bg-[#0f1117] px-3 py-2 text-sm text-[#f3f4f6] focus:border-[#3b82f6] focus:outline-none"
          @change="emit('update:status', $event.target.value)"
        >
          <option value="All">Status: All</option>
          <option value="Incomplete">Status: Incomplete</option>
          <option value="Completed">Status: Completed</option>
        </select>
      </div>

      <div class="lg:col-span-3">
        <label for="impact-filter" class="sr-only">Filter by impact</label>
        <select
          id="impact-filter"
          :value="impact"
          class="w-full rounded-md border border-[#272c3a] bg-[#0f1117] px-3 py-2 text-sm text-[#f3f4f6] focus:border-[#3b82f6] focus:outline-none"
          @change="emit('update:impact', $event.target.value)"
        >
          <option value="All">Impact: All</option>
          <option value="High">Impact: High</option>
          <option value="Medium">Impact: Medium</option>
          <option value="Low">Impact: Low</option>
        </select>
      </div>

      <div class="sm:col-span-2 lg:col-span-3">
        <label for="sort-filter" class="sr-only">Sort audit tasks</label>
        <select
          id="sort-filter"
          :value="sortBy"
          class="w-full rounded-md border border-[#272c3a] bg-[#0f1117] px-3 py-2 text-sm text-[#f3f4f6] focus:border-[#3b82f6] focus:outline-none"
          @change="emit('update:sortBy', $event.target.value)"
        >
          <option value="default">Sort: Default</option>
          <option value="impact-desc">Sort: Impact (High to Low)</option>
          <option value="impact-asc">Sort: Impact (Low to High)</option>
          <option value="incomplete-first">Sort: Incomplete First</option>
          <option value="title-asc">Sort: Title (A-Z)</option>
        </select>
      </div>
    </div>

    <div class="flex flex-wrap items-center justify-between gap-3 border-t border-[#272c3a] pt-3">
      <div class="flex flex-wrap items-center gap-1.5" role="group" aria-label="Category filter">
        <button
          type="button"
          class="rounded-md border px-2.5 py-1 text-xs font-medium transition-colors"
          :class="
            category === 'All'
              ? 'border-[#3b82f6] bg-[#172236] text-[#f3f4f6]'
              : 'border-[#272c3a] bg-[#1d212d] text-[#9ca3af] hover:text-[#f3f4f6]'
          "
          @click="emit('update:category', 'All')"
        >
          All ({{ totalCount }})
        </button>

        <button
          v-for="cat in categories"
          :key="cat"
          type="button"
          class="rounded-md border px-2.5 py-1 text-xs font-medium transition-colors"
          :class="
            category === cat
              ? 'border-[#3b82f6] bg-[#172236] text-[#f3f4f6]'
              : 'border-[#272c3a] bg-[#1d212d] text-[#9ca3af] hover:text-[#f3f4f6]'
          "
          @click="emit('update:category', cat)"
        >
          {{ cat }} ({{ categoryCounts[cat] || 0 }})
        </button>
      </div>

      <div class="flex items-center gap-3 text-xs text-[#9ca3af]">
        <span class="tabular-nums">Showing {{ filteredCount }} of {{ totalCount }}</span>
        <button
          v-if="hasActiveFilters"
          type="button"
          class="font-medium text-[#60a5fa] hover:text-[#93c5fd]"
          @click="emit('clear')"
        >
          Clear filters
        </button>
      </div>
    </div>
  </section>
</template>
