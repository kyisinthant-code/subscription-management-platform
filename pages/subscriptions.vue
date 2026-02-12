<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <div>
        <p class="text-sm text-ink-700">{{ t('manage') }}</p>
        <h1 class="font-display text-3xl text-ink-900">{{ t('subscriptions') }}</h1>
      </div>
      <span class="rounded-full bg-brand-600/10 px-4 py-2 text-xs font-semibold text-brand-700">
        {{ subscriptions.data?.length ?? 0 }} total
      </span>
    </div>

    <div class="grid gap-4 lg:grid-cols-[1.2fr_1fr]">
      <ChartCard :title="t('addSubscription')" subtitle="Validate and push a new plan" badge="Form">
        <form class="space-y-4" @submit.prevent="submit">
          <div>
            <label class="text-xs font-semibold uppercase tracking-wide text-ink-700">Company</label>
            <input
              v-model="form.company"
              type="text"
              class="mt-2 w-full rounded-2xl border border-mist-200 bg-mist-50 px-4 py-3 text-sm"
              placeholder="Acme Inc"
            />
            <p v-if="errors.company" class="mt-1 text-xs text-red-500">{{ errors.company }}</p>
          </div>
          <div class="grid gap-4 md:grid-cols-2">
            <div>
              <label class="text-xs font-semibold uppercase tracking-wide text-ink-700">{{ t('plan') }}</label>
              <select
                v-model="form.plan"
                class="mt-2 w-full rounded-2xl border border-mist-200 bg-mist-50 px-4 py-3 text-sm"
              >
                <option value="">Choose plan</option>
                <option value="Growth">Growth</option>
                <option value="Scale">Scale</option>
                <option value="Enterprise">Enterprise</option>
              </select>
              <p v-if="errors.plan" class="mt-1 text-xs text-red-500">{{ errors.plan }}</p>
            </div>
            <div>
              <label class="text-xs font-semibold uppercase tracking-wide text-ink-700">{{ t('status') }}</label>
              <select
                v-model="form.status"
                class="mt-2 w-full rounded-2xl border border-mist-200 bg-mist-50 px-4 py-3 text-sm"
              >
                <option value="">Choose status</option>
                <option value="Active">Active</option>
                <option value="Trial">Trial</option>
                <option value="Paused">Paused</option>
              </select>
              <p v-if="errors.status" class="mt-1 text-xs text-red-500">{{ errors.status }}</p>
            </div>
          </div>
          <div class="grid gap-4 md:grid-cols-2">
            <div>
              <label class="text-xs font-semibold uppercase tracking-wide text-ink-700">{{ t('amount') }}</label>
              <input
                v-model.number="form.amount"
                type="number"
                class="mt-2 w-full rounded-2xl border border-mist-200 bg-mist-50 px-4 py-3 text-sm"
                placeholder="1200"
              />
              <p v-if="errors.amount" class="mt-1 text-xs text-red-500">{{ errors.amount }}</p>
            </div>
            <div>
              <label class="text-xs font-semibold uppercase tracking-wide text-ink-700">{{ t('seats') }}</label>
              <input
                v-model.number="form.seats"
                type="number"
                class="mt-2 w-full rounded-2xl border border-mist-200 bg-mist-50 px-4 py-3 text-sm"
                placeholder="30"
              />
              <p v-if="errors.seats" class="mt-1 text-xs text-red-500">{{ errors.seats }}</p>
            </div>
          </div>
          <button
            type="submit"
            class="w-full rounded-2xl bg-brand-600 px-4 py-3 text-sm font-semibold text-white disabled:opacity-70"
            :disabled="isSubmitting"
          >
            {{ isSubmitting ? t('loading') : 'Save subscription' }}
          </button>
          <p v-if="submitError" class="text-sm text-red-500">{{ submitError }}</p>
        </form>
      </ChartCard>

      <ChartCard title="Plan mix" subtitle="Distribution" badge="Live">
        <DonutChart :percentage="74" />
      </ChartCard>
    </div>

    <ChartCard :title="t('subscriptions')" subtitle="Customer portfolio" badge="Updated now">
      <LoadingState v-if="subscriptions.pending" :label="t('loading')" />
      <ErrorState
        v-else-if="subscriptions.error"
        :message="subscriptions.error"
        :retry-label="t('tryAgain')"
        @retry="subscriptions.refresh"
      />
      <div v-else class="space-y-2">
        <div
          v-for="item in subscriptions.data"
          :key="item.id"
          class="grid items-center gap-3 rounded-2xl border border-mist-200 bg-white px-4 py-3 text-sm md:grid-cols-[1.2fr_0.8fr_0.6fr_0.6fr_0.5fr]"
        >
          <div>
            <p class="font-semibold text-ink-900">{{ item.company }}</p>
            <p class="text-xs text-ink-700">{{ item.plan }}</p>
          </div>
          <p class="text-ink-700">{{ item.status }}</p>
          <p class="text-ink-700">${{ item.amount }}</p>
          <p class="text-ink-700">{{ item.seats }}</p>
          <span class="rounded-full bg-mist-100 px-3 py-1 text-xs font-semibold text-ink-700">{{ item.owner }}</span>
        </div>
      </div>
    </ChartCard>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ middleware: ['auth'] })

import { validatePositiveNumber, validateRequired } from '~/utils/validation'

const { t } = useTranslations()

useHead({
  title: 'Subscriptions | SubscriptIQ',
  meta: [{ name: 'description', content: 'Manage customer subscriptions and plans.' }]
})

const subscriptions = useApi<{
  id: string
  company: string
  plan: string
  status: string
  amount: number
  seats: number
  owner: string
}[]>('/api/subscriptions')

await subscriptions.refresh()

const form = reactive({
  company: '',
  plan: '',
  status: '',
  amount: 0,
  seats: 1
})

const errors = reactive({
  company: '',
  plan: '',
  status: '',
  amount: '',
  seats: ''
})

const isSubmitting = ref(false)
const submitError = ref('')

const validate = () => {
  errors.company = validateRequired(form.company, 3) ? '' : 'Company name is required.'
  errors.plan = form.plan ? '' : 'Choose a plan.'
  errors.status = form.status ? '' : 'Select a status.'
  errors.amount = validatePositiveNumber(form.amount) ? '' : 'Amount must be greater than 0.'
  errors.seats = validatePositiveNumber(form.seats) ? '' : 'Seats must be greater than 0.'
  return !errors.company && !errors.plan && !errors.status && !errors.amount && !errors.seats
}

const submit = async () => {
  submitError.value = ''
  if (!validate()) return
  isSubmitting.value = true
  try {
    await $fetch('/api/subscriptions', {
      method: 'POST',
      body: form
    })
    await subscriptions.refresh()
    form.company = ''
    form.plan = ''
    form.status = ''
    form.amount = 0
    form.seats = 1
  } catch (error: any) {
    submitError.value = error?.data?.message ?? 'Unable to save subscription.'
  } finally {
    isSubmitting.value = false
  }
}
</script>
