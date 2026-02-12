<template>
  <header class="sticky top-0 z-20 border-b border-mist-200 bg-white/80 backdrop-blur">
    <div class="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
      <div class="flex items-center gap-3">
        <div class="flex h-10 w-10 items-center justify-center rounded-2xl bg-brand-600 text-white shadow-glow">
          <span class="font-display text-lg">S</span>
        </div>
        <div>
          <p class="font-display text-lg text-ink-900">{{ t('appName') }}</p>
          <p class="text-xs text-ink-700">Subscription intelligence console</p>
        </div>
      </div>
      <div class="flex items-center gap-3">
        <LanguageToggle />
        <div class="hidden items-center gap-2 rounded-full bg-mist-100 px-3 py-1 text-xs text-ink-700 md:flex">
          <span>{{ t('role') }}:</span>
          <span class="font-semibold uppercase tracking-wide">{{ auth.role ?? 'guest' }}</span>
        </div>
        <button
          v-if="auth.isAuthenticated"
          class="rounded-full border border-mist-200 px-4 py-2 text-sm font-semibold text-ink-900 hover:border-brand-600 hover:text-brand-700"
          @click="handleLogout"
        >
          {{ t('logout') }}
        </button>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
const auth = useAuthStore()
const { t } = useTranslations()

const handleLogout = () => {
  auth.logout()
  navigateTo('/login')
}
</script>
