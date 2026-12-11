<script setup>
import { ref } from 'vue'
import AppIcon from './AppIcon.vue'

defineProps({
  feedback: {
    type: Object,
    default: null,
  },
})

const emit = defineEmits(['export', 'import', 'dismiss-feedback'])

const fileInput = ref(null)

function triggerFileSelect() {
  fileInput.value?.click()
}

async function handleFileChange(event) {
  const input = event.target
  const file = input?.files?.[0]
  if (!file) return

  let text = ''
  try {
    text = await file.text()
  } catch {
    text = ''
  } finally {
    input.value = ''
  }

  emit('import', text)
}
</script>

<template>
  <section
    aria-labelledby="backup-portability-heading"
    class="rounded-lg border border-[#272c3a] bg-[#161922] p-5"
  >
    <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div class="space-y-1">
        <h2 id="backup-portability-heading" class="text-sm font-semibold text-[#f3f4f6]">
          Backup &amp; Portability
        </h2>
        <p class="max-w-xl text-xs leading-relaxed text-[#9ca3af]">
          Export your audit progress and custom tasks as a local JSON file, or import an existing
          backup. Importing replaces your current progress and custom tasks.
        </p>
      </div>

      <div class="flex shrink-0 flex-wrap items-center gap-2.5">
        <input
          ref="fileInput"
          type="file"
          accept=".json,application/json"
          aria-label="Import audit JSON file"
          class="sr-only"
          @change="handleFileChange"
        />

        <button
          type="button"
          class="inline-flex items-center gap-1.5 rounded-md border border-[#272c3a] bg-[#1d212d] px-3.5 py-2 text-xs font-medium text-[#d1d5db] transition-colors hover:border-[#374151] hover:bg-[#232836] hover:text-white"
          @click="emit('export')"
        >
          <AppIcon name="download" :size="15" />
          <span>Export JSON</span>
        </button>

        <button
          type="button"
          class="inline-flex items-center gap-1.5 rounded-md border border-[#272c3a] bg-[#1d212d] px-3.5 py-2 text-xs font-medium text-[#d1d5db] transition-colors hover:border-[#374151] hover:bg-[#232836] hover:text-white"
          @click="triggerFileSelect"
        >
          <AppIcon name="upload" :size="15" />
          <span>Import JSON</span>
        </button>
      </div>
    </div>

    <div
      v-if="feedback"
      :role="feedback.type === 'error' ? 'alert' : 'status'"
      class="mt-4 flex items-center justify-between gap-3 rounded-md border px-3 py-2 text-xs"
      :class="
        feedback.type === 'error'
          ? 'border-[#4a2228] bg-[#2a1518] text-[#f87171]'
          : 'border-[#1f4030] bg-[#13261d] text-[#4ade80]'
      "
    >
      <span>{{ feedback.message }}</span>
      <button
        type="button"
        aria-label="Dismiss backup status"
        class="shrink-0 rounded p-0.5 opacity-80 transition-opacity hover:opacity-100"
        @click="emit('dismiss-feedback')"
      >
        <AppIcon name="close" :size="14" />
      </button>
    </div>
  </section>
</template>
