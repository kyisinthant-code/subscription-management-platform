<template>
  <ClientOnly>
    <component
      :is="ApexChart"
      type="area"
      height="260"
      :options="chartOptions"
      :series="series"
    />
    <template #fallback>
      <div class="flex h-64 items-center justify-center text-sm text-ink-700">Loading chart...</div>
    </template>
  </ClientOnly>
</template>

<script setup lang="ts">
import { defineAsyncComponent } from 'vue'

const ApexChart = defineAsyncComponent(() => import('vue3-apexcharts'))

const series = [
  {
    name: 'MRR',
    data: [38, 42, 48, 45, 52, 58, 64, 72, 78]
  },
  {
    name: 'Expansion',
    data: [10, 12, 16, 18, 20, 24, 29, 33, 40]
  }
]

const chartOptions = {
  chart: {
    toolbar: { show: false },
    fontFamily: 'Sora, ui-sans-serif, system-ui',
    foreColor: '#334155'
  },
  dataLabels: { enabled: false },
  stroke: { curve: 'smooth', width: 3 },
  fill: {
    type: 'gradient',
    gradient: {
      shadeIntensity: 0.5,
      opacityFrom: 0.35,
      opacityTo: 0.05
    }
  },
  xaxis: {
    categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep']
  },
  yaxis: {
    labels: { formatter: (value: number) => `$${value}k` }
  },
  colors: ['#6366F1', '#14B8A6'],
  legend: { position: 'top', horizontalAlign: 'right' },
  grid: { strokeDashArray: 4 }
}
</script>
