<script setup>
defineProps({
  name: {
    type: String,
    required: true,
  },
  size: {
    type: Number,
    default: 18,
  },
})
</script>

<template>
  <svg
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.75"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <template v-if="name === 'shield'">
      <path d="M12 3L4.5 6.2V12C4.5 16.5 7.7 20.4 12 21.5C16.3 20.4 19.5 16.5 19.5 12V6.2L12 3Z" />
      <path d="M9.5 12.2L11.2 13.9L14.8 10.3" />
    </template>

    <template v-else-if="name === 'accounts'">
      <circle cx="9" cy="8.5" r="3.5" />
      <path d="M3.5 19C3.5 16.2 6 14.5 9 14.5C10.5 14.5 11.9 14.9 12.9 15.6" />
      <rect x="14.5" y="13.5" width="6.5" height="5.5" rx="1" />
      <path d="M16.2 13.5V12C16.2 11.1 16.9 10.4 17.75 10.4C18.6 10.4 19.3 11.1 19.3 12V13.5" />
    </template>

    <template v-else-if="name === 'network'">
      <circle cx="12" cy="12" r="8.5" />
      <path d="M3.5 12H20.5" />
      <path d="M12 3.5C14.3 5.8 15.6 8.8 15.6 12C15.6 15.2 14.3 18.2 12 20.5C9.7 18.2 8.4 15.2 8.4 12C8.4 8.8 9.7 5.8 12 3.5Z" />
    </template>

    <template v-else-if="name === 'devices'">
      <rect x="4" y="5" width="16" height="11" rx="1.5" />
      <path d="M2.5 19H21.5" />
    </template>

    <template v-else-if="name === 'backups'">
      <ellipse cx="12" cy="6.5" rx="7.5" ry="2.5" />
      <path d="M4.5 6.5V17.5C4.5 18.9 7.85 20 12 20C16.15 20 19.5 18.9 19.5 17.5V6.5" />
      <path d="M4.5 12C4.5 13.4 7.85 14.5 12 14.5C16.15 14.5 19.5 13.4 19.5 12" />
    </template>

    <template v-else-if="name === 'check'">
      <path d="M5 12.5L9.5 17L19 7.5" />
    </template>

    <template v-else-if="name === 'plus'">
      <path d="M12 5V19" />
      <path d="M5 12H19" />
    </template>

    <template v-else-if="name === 'search'">
      <circle cx="11" cy="11" r="6.5" />
      <path d="M16 16L20 20" />
    </template>

    <template v-else-if="name === 'trash'">
      <path d="M4.5 6.5H19.5" />
      <path d="M9.5 6.5V4.5H14.5V6.5" />
      <path d="M6.5 6.5L7.3 19C7.4 19.8 8 20.5 8.8 20.5H15.2C16 20.5 16.6 19.8 16.7 19L17.5 6.5" />
    </template>

    <template v-else-if="name === 'arrow-left'">
      <path d="M19 12H5" />
      <path d="M11 6L5 12L11 18" />
    </template>

    <template v-else-if="name === 'alert'">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 8V12.5" />
      <path d="M12 16H12.01" />
    </template>

    <template v-else-if="name === 'reset'">
      <path d="M4 12A8 8 0 1 0 6.3 6.3L4 8.5" />
      <path d="M4 4.5V8.5H8" />
    </template>

    <template v-else-if="name === 'external-link'">
      <path d="M14 4.5H19.5V10" />
      <path d="M10 14L19.5 4.5" />
      <path d="M18.5 14V18.5C18.5 19.3 17.8 20 17 20H5.5C4.7 20 4 19.3 4 18.5V7C4 6.2 4.7 5.5 5.5 5.5H10" />
    </template>

    <template v-else-if="name === 'close'">
      <path d="M6 6L18 18" />
      <path d="M18 6L6 18" />
    </template>

    <template v-else-if="name === 'chevron-right'">
      <path d="M9 6L15 12L9 18" />
    </template>

    <template v-else-if="name === 'edit'">
      <path d="M12 20H21" />
      <path d="M16.5 3.5A2.12 2.12 0 0 1 19.5 6.5L7 19L3 20L4 16L16.5 3.5Z" />
    </template>

    <template v-else-if="name === 'download'">
      <path d="M12 3.5V15" />
      <path d="M7.5 10.5L12 15L16.5 10.5" />
      <path d="M4.5 16.5V19C4.5 19.8 5.2 20.5 6 20.5H18C18.8 20.5 19.5 19.8 19.5 19V16.5" />
    </template>

    <template v-else-if="name === 'upload'">
      <path d="M12 15.5V4" />
      <path d="M7.5 8.5L12 4L16.5 8.5" />
      <path d="M4.5 16.5V19C4.5 19.8 5.2 20.5 6 20.5H18C18.8 20.5 19.5 19.8 19.5 19V16.5" />
    </template>
  </svg>
</template>
