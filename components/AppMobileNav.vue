<template>
  <nav class="fixed bottom-4 left-1/2 z-30 w-[92%] -translate-x-1/2 rounded-3xl border border-mist-200 bg-white/90 p-2 shadow-soft backdrop-blur lg:hidden">
    <div class="flex items-center justify-between">
      <NuxtLink
        v-for="item in navItems"
        :key="item.to"
        :to="item.to"
        class="flex flex-1 flex-col items-center gap-1 rounded-2xl px-2 py-2 text-xs font-semibold text-ink-700"
        :class="{ 'bg-brand-600/10 text-brand-700': isActive(item.to) }"
      >
        <span class="text-base">{{ item.icon }}</span>
        <span>{{ item.label }}</span>
      </NuxtLink>
    </div>
  </nav>
</template>

<script setup lang="ts">
const route = useRoute()
const auth = useAuthStore()
const { t } = useTranslations()

const navItems = computed(() => {
  const items = [
    { to: '/dashboard', label: t('dashboard'), icon: '📊' },
    { to: '/subscriptions', label: t('subscriptions'), icon: '🧾' }
  ]
  if (auth.role === 'admin') {
    items.push({ to: '/admin', label: t('admin'), icon: '🛡️' })
  }
  return items
})

const isActive = (path: string) => route.path.startsWith(path)
</script>
