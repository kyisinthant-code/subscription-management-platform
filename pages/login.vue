<template>
  <div class="space-y-6">
    <div>
      <p class="text-sm uppercase tracking-wide text-brand-700">{{ t('login') }}</p>
      <h2 class="mt-2 font-display text-3xl text-ink-900">{{ t('welcome') }}</h2>
      <p class="mt-2 text-sm text-ink-700">Use any email. Add "admin" to the email to sign in as admin.</p>
    </div>

    <form class="space-y-4" @submit.prevent="submit">
      <div>
        <label class="text-xs font-semibold uppercase tracking-wide text-ink-700">{{ t('email') }}</label>
        <input
          v-model="form.email"
          type="email"
          class="mt-2 w-full rounded-2xl border border-mist-200 bg-mist-50 px-4 py-3 text-sm focus:border-brand-600 focus:outline-none"
          placeholder="team@acme.com"
        />
        <p v-if="errors.email" class="mt-1 text-xs text-red-500">{{ errors.email }}</p>
      </div>
      <div>
        <label class="text-xs font-semibold uppercase tracking-wide text-ink-700">{{ t('password') }}</label>
        <input
          v-model="form.password"
          type="password"
          class="mt-2 w-full rounded-2xl border border-mist-200 bg-mist-50 px-4 py-3 text-sm focus:border-brand-600 focus:outline-none"
          placeholder="••••••••"
        />
        <p v-if="errors.password" class="mt-1 text-xs text-red-500">{{ errors.password }}</p>
      </div>
      <button
        type="submit"
        class="w-full rounded-2xl bg-brand-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-70"
        :disabled="auth.loading"
      >
        {{ auth.loading ? t('loading') : t('signIn') }}
      </button>
      <p v-if="auth.error" class="text-sm text-red-500">{{ auth.error }}</p>
    </form>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'auth' })

import { validateEmail, validatePassword } from '~/utils/validation'

const auth = useAuthStore()
const { t } = useTranslations()

useHead({
  title: 'Login | SubscriptIQ',
  meta: [{ name: 'description', content: 'Sign in to manage B2B SaaS subscriptions.' }]
})

const form = reactive({
  email: '',
  password: ''
})

const errors = reactive({
  email: '',
  password: ''
})

const validate = () => {
  errors.email = validateEmail(form.email) ? '' : 'Enter a valid email address.'
  errors.password = validatePassword(form.password) ? '' : 'Password must be at least 6 characters.'
  return !errors.email && !errors.password
}

const submit = async () => {
  if (!validate()) return
  const success = await auth.login({ email: form.email, password: form.password })
  if (success) {
    await navigateTo('/dashboard')
  }
}
</script>
