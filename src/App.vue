<script setup>
import { RouterView } from 'vue-router'
import AppNavbar from './components/AppNavbar.vue'
import { useAuditStore } from './stores/auditStore'

const store = useAuditStore()
</script>

<template>
  <div class="flex min-h-screen flex-col bg-[#0f1117] text-[#f3f4f6]">
    <AppNavbar
      :score="store.securityScore"
      :completed-count="store.completedCount"
      :total-count="store.totalTasks"
    />

    <main class="mx-auto w-full max-w-5xl flex-1 px-4 py-6 sm:px-6 sm:py-8">
      <RouterView />
    </main>

    <footer class="border-t border-[#272c3a] bg-[#13161e] py-4">
      <div
        class="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-2 px-4 text-xs text-[#6b7280] sm:px-6"
      >
        <span>PrivacyCheck &middot; Digital Privacy &amp; Security Audit</span>
        <span>All audit state is stored locally in your browser.</span>
      </div>
    </footer>
  </div>
</template>
