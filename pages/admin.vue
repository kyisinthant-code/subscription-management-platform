<template>
  <div class="space-y-6">
    <div>
      <p class="text-sm text-ink-700">{{ t('adminPanel') }}</p>
      <h1 class="font-display text-3xl text-ink-900">Admin Control Room</h1>
    </div>

    <div class="grid gap-4 md:grid-cols-2">
      <ChartCard title="Policy checks" subtitle="Risk and compliance" badge="Admin">
        <div class="space-y-3 text-sm text-ink-700">
          <div class="flex items-center justify-between rounded-2xl border border-mist-200 bg-white px-4 py-3">
            <span>Invoice retries configured</span>
            <span class="font-semibold text-ink-900">Yes</span>
          </div>
          <div class="flex items-center justify-between rounded-2xl border border-mist-200 bg-white px-4 py-3">
            <span>Enterprise SLA active</span>
            <span class="font-semibold text-ink-900">Enabled</span>
          </div>
          <div class="flex items-center justify-between rounded-2xl border border-mist-200 bg-white px-4 py-3">
            <span>High-risk churn list</span>
            <span class="font-semibold text-red-500">12 accounts</span>
          </div>
        </div>
      </ChartCard>

      <ChartCard title="Team workload" subtitle="Active alerts" badge="Today">
        <div class="space-y-3">
          <div class="rounded-2xl border border-mist-200 bg-white px-4 py-3 text-sm">
            <p class="font-semibold text-ink-900">Billing Ops</p>
            <p class="text-xs text-ink-700">6 escalations open</p>
          </div>
          <div class="rounded-2xl border border-mist-200 bg-white px-4 py-3 text-sm">
            <p class="font-semibold text-ink-900">CS Leadership</p>
            <p class="text-xs text-ink-700">4 renewal checkpoints</p>
          </div>
          <div class="rounded-2xl border border-mist-200 bg-white px-4 py-3 text-sm">
            <p class="font-semibold text-ink-900">Finance</p>
            <p class="text-xs text-ink-700">2 invoices pending approval</p>
          </div>
        </div>
      </ChartCard>
    </div>

    <ChartCard title="Access roles" subtitle="People with elevated access" badge="Admin">
      <div class="space-y-2">
        <div
          v-for="member in members"
          :key="member.id"
          class="flex items-center justify-between rounded-2xl border border-mist-200 bg-white px-4 py-3 text-sm"
        >
          <div>
            <p class="font-semibold text-ink-900">{{ member.name }}</p>
            <p class="text-xs text-ink-700">{{ member.email }}</p>
          </div>
          <span class="rounded-full bg-brand-600/10 px-3 py-1 text-xs font-semibold text-brand-700">
            {{ member.role }}
          </span>
        </div>
      </div>
    </ChartCard>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ middleware: ['auth', 'role-admin'] })

const { t } = useTranslations()

useHead({
  title: 'Admin | SubscriptIQ',
  meta: [{ name: 'description', content: 'Admin controls and access management.' }]
})

const members = [
  { id: '1', name: 'Aiko Tanaka', email: 'aiko@acme.com', role: 'Admin' },
  { id: '2', name: 'Miles Carter', email: 'miles@acme.com', role: 'Admin' },
  { id: '3', name: 'Priya Kapoor', email: 'priya@acme.com', role: 'Finance' }
]
</script>
