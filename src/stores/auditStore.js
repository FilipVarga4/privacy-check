import { computed, ref, watch } from 'vue'
import { defineStore } from 'pinia'
import { CATEGORIES, IMPACT_WEIGHTS, defaultTasks } from '../data/defaultTasks'

const STORAGE_KEY = 'privacy-check-audit-v1'

function normalizeTools(tools) {
  if (!Array.isArray(tools)) return []
  return tools
    .map((tool) => {
      if (typeof tool === 'string') {
        const trimmed = tool.trim()
        return trimmed ? { name: trimmed, description: '', url: '' } : null
      }
      if (tool && typeof tool === 'object' && typeof tool.name === 'string' && tool.name.trim()) {
        return {
          name: tool.name.trim(),
          description: typeof tool.description === 'string' ? tool.description.trim() : '',
          url: typeof tool.url === 'string' ? tool.url.trim() : '',
        }
      }
      return null
    })
    .filter(Boolean)
}

function isValidCustomTask(task) {
  return (
    task &&
    typeof task === 'object' &&
    typeof task.id === 'string' &&
    task.id.trim().length > 0 &&
    typeof task.title === 'string' &&
    task.title.trim().length > 0 &&
    CATEGORIES.includes(task.category) &&
    Object.prototype.hasOwnProperty.call(IMPACT_WEIGHTS, task.impact) &&
    typeof task.summary === 'string' &&
    typeof task.risk === 'string' &&
    Array.isArray(task.steps)
  )
}

function cloneDefaultTask(task, completedSet) {
  return {
    ...task,
    steps: [...task.steps],
    tools: task.tools.map((tool) => ({ ...tool })),
    completed: completedSet.has(task.id),
  }
}

function loadPersistedState() {
  let completedSet = new Set()
  let customTasks = []

  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw)
      if (parsed && Array.isArray(parsed.completedIds)) {
        completedSet = new Set(parsed.completedIds.filter((id) => typeof id === 'string'))
      }
      if (parsed && Array.isArray(parsed.customTasks)) {
        customTasks = parsed.customTasks
          .filter(isValidCustomTask)
          .map((task) => ({
            id: task.id,
            title: task.title.trim(),
            category: task.category,
            impact: task.impact,
            summary: task.summary.trim(),
            risk: task.risk.trim(),
            steps: task.steps
              .filter((step) => typeof step === 'string' && step.trim().length > 0)
              .map((step) => step.trim()),
            tools: normalizeTools(task.tools),
            isCustom: true,
            completed: Boolean(task.completed) || completedSet.has(task.id),
          }))
      }
    }
  } catch {
    // Ignore malformed storage or unavailable localStorage
  }

  const defaults = defaultTasks.map((task) => cloneDefaultTask(task, completedSet))
  return [...defaults, ...customTasks]
}

export const useAuditStore = defineStore('audit', () => {
  const tasks = ref(loadPersistedState())

  watch(
    tasks,
    (currentTasks) => {
      try {
        const payload = {
          completedIds: currentTasks.filter((task) => task.completed).map((task) => task.id),
          customTasks: currentTasks.filter((task) => task.isCustom),
        }
        localStorage.setItem(STORAGE_KEY, JSON.stringify(payload))
      } catch {
        // Ignore storage quota or private-mode errors silently
      }
    },
    { deep: true }
  )

  const totalTasks = computed(() => tasks.value.length)

  const completedCount = computed(() => tasks.value.filter((task) => task.completed).length)

  const totalWeight = computed(() =>
    tasks.value.reduce((sum, task) => sum + (IMPACT_WEIGHTS[task.impact] || 1), 0)
  )

  const earnedWeight = computed(() =>
    tasks.value.reduce(
      (sum, task) => sum + (task.completed ? IMPACT_WEIGHTS[task.impact] || 1 : 0),
      0
    )
  )

  const securityScore = computed(() => {
    if (totalWeight.value === 0) return 0
    return Math.round((earnedWeight.value / totalWeight.value) * 100)
  })

  const scoreStatus = computed(() => {
    const score = securityScore.value
    if (score < 40) return { label: 'At Risk', tone: 'danger' }
    if (score < 70) return { label: 'Needs Attention', tone: 'warning' }
    if (score < 90) return { label: 'Solid Baseline', tone: 'info' }
    return { label: 'Hardened', tone: 'success' }
  })

  const categoryStats = computed(() =>
    CATEGORIES.map((category) => {
      const items = tasks.value.filter((task) => task.category === category)
      const total = items.length
      const completed = items.filter((task) => task.completed).length
      const catTotalWeight = items.reduce(
        (sum, task) => sum + (IMPACT_WEIGHTS[task.impact] || 1),
        0
      )
      const catEarnedWeight = items.reduce(
        (sum, task) => sum + (task.completed ? IMPACT_WEIGHTS[task.impact] || 1 : 0),
        0
      )
      const score = catTotalWeight === 0 ? 0 : Math.round((catEarnedWeight / catTotalWeight) * 100)

      return {
        category,
        total,
        completed,
        earnedWeight: catEarnedWeight,
        totalWeight: catTotalWeight,
        score,
      }
    })
  )

  const recommendedTasks = computed(() =>
    tasks.value
      .filter((task) => !task.completed)
      .slice()
      .sort((a, b) => (IMPACT_WEIGHTS[b.impact] || 1) - (IMPACT_WEIGHTS[a.impact] || 1))
      .slice(0, 5)
  )

  function getTaskById(id) {
    return tasks.value.find((task) => task.id === id) || null
  }

  function toggleTask(id) {
    const target = tasks.value.find((task) => task.id === id)
    if (target) {
      target.completed = !target.completed
    }
  }

  function addCustomTask({ title, category, impact, summary, risk, steps, tools }) {
    const cleanedSteps = (steps || [])
      .map((step) => (typeof step === 'string' ? step.trim() : ''))
      .filter(Boolean)

    const newTask = {
      id: `custom-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      title: title.trim(),
      category: CATEGORIES.includes(category) ? category : CATEGORIES[0],
      impact: Object.prototype.hasOwnProperty.call(IMPACT_WEIGHTS, impact) ? impact : 'Medium',
      summary: summary.trim(),
      risk: risk.trim(),
      steps: cleanedSteps,
      tools: normalizeTools(tools),
      isCustom: true,
      completed: false,
    }

    tasks.value.push(newTask)
    return newTask
  }

  function updateCustomTask(id, { title, category, impact, summary, risk, steps, tools }) {
    const target = tasks.value.find((task) => task.id === id && task.isCustom)
    if (!target) return null

    const cleanedSteps = (steps || [])
      .map((step) => (typeof step === 'string' ? step.trim() : ''))
      .filter(Boolean)

    target.title = title.trim()
    target.category = CATEGORIES.includes(category) ? category : target.category
    target.impact = Object.prototype.hasOwnProperty.call(IMPACT_WEIGHTS, impact)
      ? impact
      : target.impact
    target.summary = summary.trim()
    target.risk = risk.trim()
    target.steps = cleanedSteps
    target.tools = normalizeTools(tools)

    return target
  }

  function deleteCustomTask(id) {
    const index = tasks.value.findIndex((task) => task.id === id && task.isCustom)
    if (index === -1) return false
    tasks.value.splice(index, 1)
    return true
  }

  function resetProgress() {
    tasks.value.forEach((task) => {
      task.completed = false
    })
  }

  function exportAuditData() {
    return {
      app: 'PrivacyCheck',
      version: 1,
      exportedAt: new Date().toISOString(),
      completedIds: tasks.value.filter((task) => task.completed).map((task) => task.id),
      customTasks: tasks.value
        .filter((task) => task.isCustom)
        .map((task) => ({
          ...task,
          steps: [...task.steps],
          tools: task.tools.map((tool) => ({ ...tool })),
        })),
    }
  }

  function importAuditData(rawInput) {
    let parsed = rawInput

    if (typeof rawInput === 'string') {
      try {
        parsed = JSON.parse(rawInput)
      } catch {
        return { ok: false, error: 'Invalid JSON file. Could not parse backup.' }
      }
    }

    if (
      !parsed ||
      typeof parsed !== 'object' ||
      Array.isArray(parsed) ||
      !Array.isArray(parsed.completedIds) ||
      (parsed.customTasks !== undefined && !Array.isArray(parsed.customTasks))
    ) {
      return { ok: false, error: 'File does not match the PrivacyCheck backup format.' }
    }

    const completedSet = new Set(
      parsed.completedIds.filter((id) => typeof id === 'string' && id.trim().length > 0)
    )
    const defaultIds = new Set(defaultTasks.map((task) => task.id))
    const seenCustomIds = new Set()

    const customTasks = (parsed.customTasks || [])
      .filter((task) => {
        if (!isValidCustomTask(task)) return false
        const trimmedId = task.id.trim()
        if (defaultIds.has(trimmedId) || seenCustomIds.has(trimmedId)) return false
        const cleanedSteps = task.steps
          .filter((step) => typeof step === 'string' && step.trim().length > 0)
          .map((step) => step.trim())
        if (cleanedSteps.length === 0) return false
        seenCustomIds.add(trimmedId)
        return true
      })
      .map((task) => {
        const trimmedId = task.id.trim()
        return {
          id: trimmedId,
          title: task.title.trim(),
          category: task.category,
          impact: task.impact,
          summary: task.summary.trim(),
          risk: task.risk.trim(),
          steps: task.steps
            .filter((step) => typeof step === 'string' && step.trim().length > 0)
            .map((step) => step.trim()),
          tools: normalizeTools(task.tools),
          isCustom: true,
          completed: Boolean(task.completed) || completedSet.has(trimmedId),
        }
      })

    const defaults = defaultTasks.map((task) => cloneDefaultTask(task, completedSet))
    tasks.value = [...defaults, ...customTasks]

    return {
      ok: true,
      completedCount: tasks.value.filter((task) => task.completed).length,
      customCount: customTasks.length,
    }
  }

  return {
    tasks,
    totalTasks,
    completedCount,
    totalWeight,
    earnedWeight,
    securityScore,
    scoreStatus,
    categoryStats,
    recommendedTasks,
    getTaskById,
    toggleTask,
    addCustomTask,
    updateCustomTask,
    deleteCustomTask,
    resetProgress,
    exportAuditData,
    importAuditData,
  }
})
