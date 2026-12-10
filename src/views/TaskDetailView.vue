<script setup>
import { computed, ref } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import AppIcon from '../components/AppIcon.vue'
import ConfirmDialog from '../components/ConfirmDialog.vue'
import ImpactBadge from '../components/ImpactBadge.vue'
import { useAuditStore } from '../stores/auditStore'

const route = useRoute()
const router = useRouter()
const store = useAuditStore()

const showDeleteDialog = ref(false)
const task = computed(() => store.getTaskById(route.params.id))

function confirmDelete() {
  if (!task.value) return
  store.deleteCustomTask(task.value.id)
  showDeleteDialog.value = false
  router.push({ name: 'audit' })
}
</script>

<template>
  <div class="space-y-6">
    <div>
      <RouterLink
        to="/audit"
        class="inline-flex items-center gap-1.5 text-xs font-medium text-[#9ca3af] transition-colors hover:text-[#f3f4f6]"
      >
        <AppIcon name="arrow-left" :size="14" />
        <span>Back to Audit Checklist</span>
      </RouterLink>
    </div>

    <div
      v-if="!task"
      class="flex flex-col items-center justify-center gap-3 rounded-lg border border-[#272c3a] bg-[#161922] p-8 text-center"
    >
      <h1 class="text-base font-semibold text-[#f3f4f6]">Task not found</h1>
      <p class="text-sm text-[#9ca3af]">
        The requested audit task does not exist or may have been deleted.
      </p>
      <RouterLink
        to="/audit"
        class="rounded-md bg-[#3b82f6] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#2563eb]"
      >
        Return to Checklist
      </RouterLink>
    </div>

    <template v-else>
      <section class="rounded-lg border border-[#272c3a] bg-[#161922] p-5 sm:p-6">
        <div class="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
          <div class="space-y-2.5">
            <div class="flex flex-wrap items-center gap-2">
              <span
                class="rounded border border-[#272c3a] bg-[#1d212d] px-2 py-0.5 text-xs text-[#9ca3af]"
              >
                {{ task.category }}
              </span>
              <ImpactBadge :impact="task.impact" :show-weight="true" />
              <span
                v-if="task.isCustom"
                class="rounded border border-[#272c3a] bg-[#1d212d] px-2 py-0.5 text-xs text-[#9ca3af]"
              >
                Custom Task
              </span>
            </div>

            <h1 class="text-xl font-semibold tracking-tight text-[#f3f4f6]">
              {{ task.title }}
            </h1>
            <p class="max-w-2xl text-sm leading-relaxed text-[#9ca3af]">
              {{ task.summary }}
            </p>
          </div>

          <div class="shrink-0">
            <button
              type="button"
              class="inline-flex items-center gap-2 rounded-md border px-4 py-2 text-xs font-medium transition-colors"
              :class="
                task.completed
                  ? 'border-[#1f4030] bg-[#13261d] text-[#4ade80] hover:bg-[#193327]'
                  : 'border-transparent bg-[#3b82f6] text-white hover:bg-[#2563eb]'
              "
              @click="store.toggleTask(task.id)"
            >
              <AppIcon name="check" :size="15" />
              <span>{{ task.completed ? 'Completed — Mark Incomplete' : 'Mark as Completed' }}</span>
            </button>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="risk-heading"
        class="rounded-lg border border-[#272c3a] bg-[#161922] p-5 sm:p-6"
      >
        <h2 id="risk-heading" class="text-sm font-semibold text-[#f3f4f6]">Security Risk</h2>
        <p class="mt-2 text-sm leading-relaxed text-[#d1d5db]">
          {{ task.risk }}
        </p>
      </section>

      <section
        aria-labelledby="steps-heading"
        class="rounded-lg border border-[#272c3a] bg-[#161922] p-5 sm:p-6"
      >
        <h2 id="steps-heading" class="text-sm font-semibold text-[#f3f4f6]">
          Step-by-Step Instructions
        </h2>
        <ol class="mt-3 space-y-2.5">
          <li
            v-for="(step, index) in task.steps"
            :key="index"
            class="flex items-start gap-3 rounded-md border border-[#272c3a] bg-[#1d212d] p-3 text-sm text-[#d1d5db]"
          >
            <span
              class="tabular-nums flex h-6 w-6 shrink-0 items-center justify-center rounded border border-[#272c3a] bg-[#161922] text-xs font-semibold text-[#9ca3af]"
            >
              {{ index + 1 }}
            </span>
            <span class="leading-relaxed">{{ step }}</span>
          </li>
        </ol>
      </section>

      <section
        v-if="task.tools.length > 0"
        aria-labelledby="tools-heading"
        class="rounded-lg border border-[#272c3a] bg-[#161922] p-5 sm:p-6"
      >
        <h2 id="tools-heading" class="text-sm font-semibold text-[#f3f4f6]">
          Recommended Open-Source &amp; Privacy Tools
        </h2>
        <div class="mt-3 grid gap-3 sm:grid-cols-2">
          <div
            v-for="tool in task.tools"
            :key="tool.name"
            class="flex items-start justify-between gap-3 rounded-md border border-[#272c3a] bg-[#1d212d] p-3.5"
          >
            <div class="space-y-1">
              <h3 class="text-sm font-medium text-[#f3f4f6]">{{ tool.name }}</h3>
              <p v-if="tool.description" class="text-xs leading-relaxed text-[#9ca3af]">
                {{ tool.description }}
              </p>
            </div>
            <a
              v-if="tool.url"
              :href="tool.url"
              target="_blank"
              rel="noopener noreferrer"
              :aria-label="`Open ${tool.name} website`"
              class="shrink-0 rounded p-1.5 text-[#9ca3af] transition-colors hover:bg-[#232836] hover:text-[#60a5fa]"
            >
              <AppIcon name="external-link" :size="15" />
            </a>
          </div>
        </div>
      </section>

      <div
        v-if="task.isCustom"
        class="flex flex-wrap items-center justify-end gap-2.5 border-t border-[#272c3a] pt-4"
      >
        <RouterLink
          :to="{ name: 'edit-task', params: { id: task.id } }"
          class="inline-flex items-center gap-2 rounded-md border border-[#272c3a] bg-[#1d212d] px-3.5 py-2 text-xs font-medium text-[#d1d5db] transition-colors hover:bg-[#232836] hover:text-white"
        >
          <AppIcon name="edit" :size="14" />
          <span>Edit Custom Task</span>
        </RouterLink>

        <button
          type="button"
          class="inline-flex items-center gap-2 rounded-md border border-[#4a2228] bg-[#2a1518] px-3.5 py-2 text-xs font-medium text-[#f87171] transition-colors hover:bg-[#381b20]"
          @click="showDeleteDialog = true"
        >
          <AppIcon name="trash" :size="14" />
          <span>Delete Custom Task</span>
        </button>
      </div>

      <ConfirmDialog
        :open="showDeleteDialog"
        title="Delete custom task?"
        :message="`Remove '${task.title}' from your audit checklist? This action cannot be undone.`"
        confirm-label="Delete Task"
        :danger="true"
        @confirm="confirmDelete"
        @cancel="showDeleteDialog = false"
      />
    </template>
  </div>
</template>
