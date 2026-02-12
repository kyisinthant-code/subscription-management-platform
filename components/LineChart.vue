<template>
  <div class="h-40">
    <svg viewBox="0 0 320 120" class="h-full w-full">
      <defs>
        <linearGradient id="lineGradient" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#6366F1" />
          <stop offset="100%" stop-color="#14B8A6" />
        </linearGradient>
      </defs>
      <polyline
        :points="points"
        fill="none"
        stroke="url(#lineGradient)"
        stroke-width="4"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <polyline :points="areaPoints" fill="url(#lineGradient)" opacity="0.15" />
    </svg>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{ values: number[] }>()

const points = computed(() => {
  if (props.values.length < 2) {
    return '0,110 320,110'
  }
  const step = 320 / (props.values.length - 1)
  return props.values
    .map((value, index) => {
      const x = index * step
      const y = 110 - value * 0.8
      return `${x},${y}`
    })
    .join(' ')
})

const areaPoints = computed(() => {
  return `${points.value} 320,120 0,120`
})
</script>
