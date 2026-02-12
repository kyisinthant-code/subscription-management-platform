<template>
  <div class="flex items-center gap-6">
    <svg viewBox="0 0 120 120" class="h-28 w-28">
      <circle cx="60" cy="60" r="46" fill="none" stroke="#E2E8F0" stroke-width="12" />
      <circle
        cx="60"
        cy="60"
        r="46"
        fill="none"
        stroke="#6366F1"
        stroke-width="12"
        stroke-linecap="round"
        :stroke-dasharray="dashArray"
        stroke-dashoffset="12"
      />
      <circle
        cx="60"
        cy="60"
        r="34"
        fill="#ffffff"
        opacity="0.85"
      />
      <text x="60" y="60" text-anchor="middle" dominant-baseline="central" class="fill-ink-900 text-sm font-semibold">
        {{ percentage }}%
      </text>
    </svg>
    <div class="space-y-2">
      <div v-for="item in segments" :key="item.label" class="flex items-center gap-2 text-xs text-ink-700">
        <span class="h-2 w-2 rounded-full" :style="{ background: item.color }"></span>
        <span>{{ item.label }}</span>
        <span class="ml-auto font-semibold text-ink-900">{{ item.value }}%</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{ percentage: number }>()

const dashArray = computed(() => `${(props.percentage / 100) * 289} 289`)

const segments = computed(() => [
  { label: 'Retained', value: props.percentage, color: '#6366F1' },
  { label: 'At Risk', value: 100 - props.percentage, color: '#E2E8F0' }
])
</script>
