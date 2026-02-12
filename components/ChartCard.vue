<template>
  <div class="glass gradient-border rounded-3xl p-5 shadow-soft">
    <div class="mb-4 flex items-center justify-between">
      <div>
        <p class="text-sm font-semibold text-ink-900">{{ title }}</p>
        <p class="text-xs text-ink-700">{{ subtitle }}</p>
      </div>
      <span class="rounded-full bg-brand-600/10 px-3 py-1 text-xs font-semibold text-brand-700">{{ badge }}</span>
    </div>
    <slot />
  </div>
</template>

<script setup lang="ts">
defineProps<{ title: string; subtitle: string; badge: string }>()
</script>
