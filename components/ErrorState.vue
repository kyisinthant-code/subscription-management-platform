<template>
  <div class="glass gradient-border rounded-3xl p-4 text-sm text-red-600">
    <p class="font-semibold">{{ title }}</p>
    <p class="mt-1 text-xs text-red-500">{{ message }}</p>
    <button
      v-if="showRetry"
      class="mt-3 rounded-full border border-red-200 px-3 py-1 text-xs font-semibold text-red-600 hover:border-red-400"
      @click="$emit('retry')"
    >
      {{ retryLabel }}
    </button>
  </div>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{ title?: string; message: string; showRetry?: boolean; retryLabel?: string }>(),
  {
    title: 'Error',
    showRetry: true,
    retryLabel: 'Try again'
  }
)

defineEmits<{ retry: [] }>()
</script>
