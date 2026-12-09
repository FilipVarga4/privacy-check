<script setup>
import { onBeforeUnmount, watch } from 'vue'
import AppIcon from './AppIcon.vue'

const props = defineProps({
  open: {
    type: Boolean,
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  message: {
    type: String,
    required: true,
  },
  confirmLabel: {
    type: String,
    default: 'Confirm',
  },
  cancelLabel: {
    type: String,
    default: 'Cancel',
  },
  danger: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['confirm', 'cancel'])

function handleKeydown(event) {
  if (event.key === 'Escape' && props.open) {
    emit('cancel')
  }
}

watch(
  () => props.open,
  (isOpen) => {
    if (isOpen) {
      window.addEventListener('keydown', handleKeydown)
    } else {
      window.removeEventListener('keydown', handleKeydown)
    }
  },
  { immediate: true }
)

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <div
    v-if="open"
    role="dialog"
    aria-modal="true"
    :aria-labelledby="'confirm-dialog-title'"
    class="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
    @click.self="emit('cancel')"
  >
    <div class="w-full max-w-md rounded-lg border border-[#272c3a] bg-[#161922] p-5">
      <div class="flex items-start gap-3">
        <span
          class="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border"
          :class="
            danger
              ? 'border-[#4a2228] bg-[#2a1518] text-[#f87171]'
              : 'border-[#272c3a] bg-[#1d212d] text-[#60a5fa]'
          "
        >
          <AppIcon name="alert" :size="18" />
        </span>

        <div class="space-y-1.5">
          <h2 id="confirm-dialog-title" class="text-base font-semibold text-[#f3f4f6]">
            {{ title }}
          </h2>
          <p class="text-sm leading-relaxed text-[#9ca3af]">
            {{ message }}
          </p>
        </div>
      </div>

      <div class="mt-5 flex items-center justify-end gap-2.5">
        <button
          type="button"
          class="rounded-md border border-[#272c3a] bg-[#1d212d] px-3.5 py-2 text-xs font-medium text-[#d1d5db] transition-colors hover:bg-[#232836] hover:text-white"
          @click="emit('cancel')"
        >
          {{ cancelLabel }}
        </button>

        <button
          type="button"
          class="rounded-md px-3.5 py-2 text-xs font-medium text-white transition-colors"
          :class="
            danger
              ? 'bg-[#dc2626] hover:bg-[#b91c1c]'
              : 'bg-[#3b82f6] hover:bg-[#2563eb]'
          "
          @click="emit('confirm')"
        >
          {{ confirmLabel }}
        </button>
      </div>
    </div>
  </div>
</template>
