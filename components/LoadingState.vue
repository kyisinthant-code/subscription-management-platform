<template>
  <div class="glass gradient-border flex items-center gap-3 rounded-3xl p-4 text-sm text-ink-700">
    <span class="h-2 w-2 animate-pulse rounded-full bg-brand-600"></span>
    <span>{{ label }}</span>
  </div>
</template>

<script setup lang="ts">
withDefaults(defineProps<{ label?: string }>(), {
  label: 'Loading...'
})
</script>
