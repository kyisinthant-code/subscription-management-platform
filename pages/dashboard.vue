<template>
  <div class="space-y-6">
    <div class="flex flex-wrap items-center justify-between gap-4">
      <div>
        <p class="text-sm text-ink-700">{{ t('overview') }}</p>
        <h1 class="font-display text-3xl text-ink-900">{{ t('dashboard') }}</h1>
      </div>
      <div v-if="denied" class="rounded-full bg-red-100 px-4 py-2 text-xs font-semibold text-red-600">
        {{ t('accessDenied') }}
      </div>
    </div>

    <LoadingState v-if="metrics.pending" :label="t('loading')" />
    <ErrorState
      v-else-if="metrics.error"
      :message="metrics.error"
      :retry-label="t('tryAgain')"
      @retry="metrics.refresh"
    />

    <div v-else class="grid gap-4 md:grid-cols-2 lg:grid-cols-4 stagger">
      <MetricCard
        v-for="card in metricCards"
        :key="card.label"
        :label="card.label"
        :value="card.value"
        :helper="card.helper"
        :icon="card.icon"
      />
    </div>

    <div class="grid gap-4 lg:grid-cols-[2fr_1fr]">
      <ChartCard title="Revenue growth" subtitle="MRR trend" badge="Q1 2026">
        <LineChart :values="metrics.data?.trend ?? []" />
      </ChartCard>
      <ChartCard title="Retention" subtitle="Customer stability" :badge="retentionBadge">
        <DonutChart :percentage="metrics.data?.retention ?? 0" />
      </ChartCard>
    </div>

    <ChartCard title="Advanced analytics" subtitle="Multi-series revenue insights" badge="ApexCharts">
      <AdvancedChart />
    </ChartCard>

    <ChartCard :title="t('recentActivity')" subtitle="Latest subscription events" badge="Live">
      <LoadingState v-if="activity.pending" :label="t('loading')" />
      <ErrorState
        v-else-if="activity.error"
        :message="activity.error"
        :retry-label="t('tryAgain')"
        @retry="activity.refresh"
      />
      <div v-else class="space-y-3">
        <div
          v-for="item in activity.data"
          :key="item.id"
          class="flex items-center justify-between rounded-2xl border border-mist-200 bg-white px-4 py-3 text-sm"
        >
          <div>
            <p class="font-semibold text-ink-900">{{ item.title }}</p>
            <p class="text-xs text-ink-700">{{ item.detail }}</p>
          </div>
          <span class="text-xs text-ink-700">{{ item.time }}</span>
        </div>
      </div>
    </ChartCard>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ middleware: ['auth'] })

const { t } = useTranslations()
const route = useRoute()
const denied = computed(() => route.query.denied === '1')

useHead({
  title: 'Dashboard | SubscriptIQ',
  meta: [{ name: 'description', content: 'Subscription analytics, retention, and MRR insights.' }]
})

const metrics = useApi<{
  mrr: string
  churn: string
  trial: string
  growth: string
  retention: number
  trend: number[]
}>('/api/metrics')

const activity = useApi<{
  id: string
  title: string
  detail: string
  time: string
}[]>('/api/activity')

await metrics.refresh()
await activity.refresh()

const metricCards = computed(() => [
  { label: t('activeMrr'), value: metrics.data.value?.mrr ?? '--', helper: '+12.4% vs last month', icon: '💸' },
  { label: t('churn'), value: metrics.data.value?.churn ?? '--', helper: 'Enterprise accounts', icon: '📉' },
  { label: t('trial'), value: metrics.data.value?.trial ?? '--', helper: 'From product-led flows', icon: '🧪' },
  { label: t('growth'), value: metrics.data.value?.growth ?? '--', helper: 'Net revenue retention', icon: '🚀' }
])

const retentionBadge = computed(() => `${metrics.data.value?.retention ?? 0}%`)
</script>
