<template>
  <div class="glass gradient-border rounded-3xl p-4 shadow-soft">
    <div class="flex items-center justify-between">
      <p class="text-xs font-semibold uppercase tracking-wide text-ink-700">{{ label }}</p>
      <span class="text-lg">{{ icon }}</span>
    </div>
    <p class="mt-3 text-2xl font-display text-ink-900">{{ value }}</p>
    <p class="mt-1 text-xs text-ink-700">{{ helper }}</p>
  </div>
</template>

<script setup lang="ts">
defineProps<{ label: string; value: string; helper: string; icon: string }>()
</script>
