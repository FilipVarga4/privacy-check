<script setup>
import AppIcon from './AppIcon.vue'

const props = defineProps({
  modelValue: {
    type: Array,
    required: true,
  },
  label: {
    type: String,
    required: true,
  },
  placeholder: {
    type: String,
    default: '',
  },
  addLabel: {
    type: String,
    default: 'Add item',
  },
  error: {
    type: String,
    default: '',
  },
  minItems: {
    type: Number,
    default: 0,
  },
  maxItems: {
    type: Number,
    default: 10,
  },
  numbered: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['update:modelValue'])

function updateItem(index, value) {
  const next = props.modelValue.slice()
  next[index] = value
  emit('update:modelValue', next)
}

function addItem() {
  if (props.modelValue.length >= props.maxItems) return
  emit('update:modelValue', [...props.modelValue, ''])
}

function removeItem(index) {
  if (props.modelValue.length <= props.minItems) return
  const next = props.modelValue.filter((_, idx) => idx !== index)
  emit('update:modelValue', next)
}
</script>

<template>
  <div class="space-y-2">
    <div class="flex items-center justify-between">
      <span class="block text-sm font-medium text-[#f3f4f6]">{{ label }}</span>
      <span class="tabular-nums text-xs text-[#6b7280]">
        {{ modelValue.length }} / {{ maxItems }}
      </span>
    </div>

    <div class="space-y-2">
      <div
        v-for="(item, index) in modelValue"
        :key="index"
        class="flex items-center gap-2"
      >
        <span
          v-if="numbered"
          class="tabular-nums flex h-9 w-7 shrink-0 items-center justify-center rounded-md border border-[#272c3a] bg-[#1d212d] text-xs font-medium text-[#9ca3af]"
        >
          {{ index + 1 }}
        </span>

        <input
          type="text"
          :value="item"
          :placeholder="placeholder"
          :aria-label="`${label} item ${index + 1}`"
          class="w-full rounded-md border bg-[#0f1117] px-3 py-2 text-sm text-[#f3f4f6] placeholder-[#6b7280] focus:border-[#3b82f6] focus:outline-none"
          :class="error ? 'border-[#ef4444]' : 'border-[#272c3a]'"
          @input="updateItem(index, $event.target.value)"
        />

        <button
          type="button"
          :disabled="modelValue.length <= minItems"
          :aria-label="`Remove ${label} item ${index + 1}`"
          class="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[#272c3a] bg-[#1d212d] text-[#9ca3af] transition-colors hover:border-[#4a2228] hover:bg-[#2a1518] hover:text-[#f87171] disabled:cursor-not-allowed disabled:opacity-40"
          @click="removeItem(index)"
        >
          <AppIcon name="close" :size="15" />
        </button>
      </div>
    </div>

    <div class="flex items-center justify-between pt-1">
      <button
        type="button"
        :disabled="modelValue.length >= maxItems"
        class="inline-flex items-center gap-1.5 rounded-md border border-[#272c3a] bg-[#1d212d] px-3 py-1.5 text-xs font-medium text-[#d1d5db] transition-colors hover:border-[#374151] hover:bg-[#232836] hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
        @click="addItem"
      >
        <AppIcon name="plus" :size="14" />
        <span>{{ addLabel }}</span>
      </button>
    </div>

    <p v-if="error" class="text-xs text-[#f87171]">{{ error }}</p>
  </div>
</template>
