<script setup>
import { reactive } from 'vue'
import { RouterLink } from 'vue-router'
import DynamicListInput from './DynamicListInput.vue'
import { CATEGORIES } from '../data/defaultTasks'

const props = defineProps({
  initialTask: {
    type: Object,
    default: null,
  },
  submitLabel: {
    type: String,
    default: 'Save Custom Task',
  },
  cancelTo: {
    type: [String, Object],
    default: '/audit',
  },
})

const emit = defineEmits(['submit'])

function resolveInitialSteps(task) {
  if (task && Array.isArray(task.steps) && task.steps.length > 0) {
    return task.steps.slice()
  }
  return ['']
}

function resolveInitialTools(task) {
  if (task && Array.isArray(task.tools) && task.tools.length > 0) {
    const names = task.tools
      .map((tool) => (typeof tool === 'string' ? tool : tool?.name || ''))
      .filter(Boolean)
    return names.length > 0 ? names : ['']
  }
  return ['']
}

const form = reactive({
  title: props.initialTask?.title || '',
  category: CATEGORIES.includes(props.initialTask?.category)
    ? props.initialTask.category
    : CATEGORIES[0],
  impact: ['High', 'Medium', 'Low'].includes(props.initialTask?.impact)
    ? props.initialTask.impact
    : 'Medium',
  summary: props.initialTask?.summary || '',
  risk: props.initialTask?.risk || '',
  steps: resolveInitialSteps(props.initialTask),
  tools: resolveInitialTools(props.initialTask),
})

const touched = reactive({
  title: false,
  summary: false,
  risk: false,
  steps: false,
})

const errors = reactive({
  title: '',
  category: '',
  impact: '',
  summary: '',
  risk: '',
  steps: '',
})

function validateField(field) {
  if (field === 'title') {
    const len = form.title.trim().length
    if (len === 0) errors.title = 'Task title is required.'
    else if (len < 3) errors.title = 'Title must be at least 3 characters.'
    else if (len > 100) errors.title = 'Title must be 100 characters or fewer.'
    else errors.title = ''
  }

  if (field === 'category') {
    errors.category = CATEGORIES.includes(form.category) ? '' : 'Select a valid category.'
  }

  if (field === 'impact') {
    errors.impact = ['High', 'Medium', 'Low'].includes(form.impact)
      ? ''
      : 'Select a valid impact level.'
  }

  if (field === 'summary') {
    const len = form.summary.trim().length
    if (len === 0) errors.summary = 'Short summary is required.'
    else if (len < 5) errors.summary = 'Summary must be at least 5 characters.'
    else if (len > 160) errors.summary = 'Summary must be 160 characters or fewer.'
    else errors.summary = ''
  }

  if (field === 'risk') {
    const len = form.risk.trim().length
    if (len === 0) errors.risk = 'Security risk explanation is required.'
    else if (len < 10) errors.risk = 'Risk description must be at least 10 characters.'
    else if (len > 600) errors.risk = 'Risk description must be 600 characters or fewer.'
    else errors.risk = ''
  }

  if (field === 'steps') {
    const validSteps = form.steps.map((s) => s.trim()).filter(Boolean)
    errors.steps = validSteps.length === 0 ? 'Add at least one actionable instruction step.' : ''
  }
}

function handleBlur(field) {
  touched[field] = true
  validateField(field)
}

function validateAll() {
  touched.title = true
  touched.summary = true
  touched.risk = true
  touched.steps = true

  validateField('title')
  validateField('category')
  validateField('impact')
  validateField('summary')
  validateField('risk')
  validateField('steps')

  return (
    !errors.title &&
    !errors.category &&
    !errors.impact &&
    !errors.summary &&
    !errors.risk &&
    !errors.steps
  )
}

function handleSubmit() {
  if (!validateAll()) return

  emit('submit', {
    title: form.title,
    category: form.category,
    impact: form.impact,
    summary: form.summary,
    risk: form.risk,
    steps: form.steps,
    tools: form.tools,
  })
}
</script>

<template>
  <form
    novalidate
    class="space-y-5 rounded-lg border border-[#272c3a] bg-[#161922] p-5 sm:p-6"
    @submit.prevent="handleSubmit"
  >
    <div class="space-y-1.5">
      <label for="task-title" class="block text-sm font-medium text-[#f3f4f6]">
        Task Title
      </label>
      <input
        id="task-title"
        v-model="form.title"
        type="text"
        maxlength="100"
        placeholder="e.g. Enable SSH key-only authentication on home server"
        :aria-invalid="Boolean(errors.title)"
        class="w-full rounded-md border bg-[#0f1117] px-3 py-2 text-sm text-[#f3f4f6] placeholder-[#6b7280] focus:border-[#3b82f6] focus:outline-none"
        :class="errors.title ? 'border-[#ef4444]' : 'border-[#272c3a]'"
        @blur="handleBlur('title')"
        @input="touched.title && validateField('title')"
      />
      <p v-if="errors.title" class="text-xs text-[#f87171]">{{ errors.title }}</p>
    </div>

    <div class="grid gap-4 sm:grid-cols-2">
      <div class="space-y-1.5">
        <label for="task-category" class="block text-sm font-medium text-[#f3f4f6]">
          Category
        </label>
        <select
          id="task-category"
          v-model="form.category"
          class="w-full rounded-md border border-[#272c3a] bg-[#0f1117] px-3 py-2 text-sm text-[#f3f4f6] focus:border-[#3b82f6] focus:outline-none"
        >
          <option v-for="cat in CATEGORIES" :key="cat" :value="cat">
            {{ cat }}
          </option>
        </select>
        <p v-if="errors.category" class="text-xs text-[#f87171]">{{ errors.category }}</p>
      </div>

      <div class="space-y-1.5">
        <label for="task-impact" class="block text-sm font-medium text-[#f3f4f6]">
          Security Impact
        </label>
        <select
          id="task-impact"
          v-model="form.impact"
          class="w-full rounded-md border border-[#272c3a] bg-[#0f1117] px-3 py-2 text-sm text-[#f3f4f6] focus:border-[#3b82f6] focus:outline-none"
        >
          <option value="High">High (3 pts)</option>
          <option value="Medium">Medium (2 pts)</option>
          <option value="Low">Low (1 pt)</option>
        </select>
        <p v-if="errors.impact" class="text-xs text-[#f87171]">{{ errors.impact }}</p>
      </div>
    </div>

    <div class="space-y-1.5">
      <label for="task-summary" class="block text-sm font-medium text-[#f3f4f6]">
        Short Summary
      </label>
      <input
        id="task-summary"
        v-model="form.summary"
        type="text"
        maxlength="160"
        placeholder="Concise one-sentence summary shown in the checklist."
        :aria-invalid="Boolean(errors.summary)"
        class="w-full rounded-md border bg-[#0f1117] px-3 py-2 text-sm text-[#f3f4f6] placeholder-[#6b7280] focus:border-[#3b82f6] focus:outline-none"
        :class="errors.summary ? 'border-[#ef4444]' : 'border-[#272c3a]'"
        @blur="handleBlur('summary')"
        @input="touched.summary && validateField('summary')"
      />
      <p v-if="errors.summary" class="text-xs text-[#f87171]">{{ errors.summary }}</p>
    </div>

    <div class="space-y-1.5">
      <label for="task-risk" class="block text-sm font-medium text-[#f3f4f6]">
        Security Risk
      </label>
      <textarea
        id="task-risk"
        v-model="form.risk"
        rows="3"
        maxlength="600"
        placeholder="Explain what threat or vulnerability this task mitigates."
        :aria-invalid="Boolean(errors.risk)"
        class="w-full rounded-md border bg-[#0f1117] px-3 py-2 text-sm text-[#f3f4f6] placeholder-[#6b7280] focus:border-[#3b82f6] focus:outline-none"
        :class="errors.risk ? 'border-[#ef4444]' : 'border-[#272c3a]'"
        @blur="handleBlur('risk')"
        @input="touched.risk && validateField('risk')"
      ></textarea>
      <p v-if="errors.risk" class="text-xs text-[#f87171]">{{ errors.risk }}</p>
    </div>

    <DynamicListInput
      v-model="form.steps"
      label="Step-by-Step Instructions"
      placeholder="Describe an actionable step..."
      add-label="Add step"
      :min-items="1"
      :max-items="10"
      :numbered="true"
      :error="errors.steps"
      @update:model-value="touched.steps && validateField('steps')"
    />

    <DynamicListInput
      v-model="form.tools"
      label="Recommended Tools (Optional)"
      placeholder="e.g. OpenSSH, WireGuard, KeePassXC"
      add-label="Add tool"
      :min-items="0"
      :max-items="6"
    />

    <div class="flex items-center justify-end gap-3 border-t border-[#272c3a] pt-4">
      <RouterLink
        :to="cancelTo"
        class="rounded-md border border-[#272c3a] bg-[#1d212d] px-4 py-2 text-xs font-medium text-[#d1d5db] transition-colors hover:bg-[#232836] hover:text-white"
      >
        Cancel
      </RouterLink>
      <button
        type="submit"
        class="rounded-md bg-[#3b82f6] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#2563eb]"
      >
        {{ submitLabel }}
      </button>
    </div>
  </form>
</template>
