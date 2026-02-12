<template>
  <aside class="glass gradient-border hidden h-fit rounded-3xl p-4 shadow-soft lg:block">
    <nav class="flex flex-col gap-2 text-sm">
      <NuxtLink
        v-for="item in navItems"
        :key="item.to"
        :to="item.to"
        class="flex items-center gap-2 rounded-2xl px-3 py-2 text-ink-700 transition hover:bg-brand-600/10 hover:text-brand-700"
        :class="{ 'bg-brand-600/10 text-brand-700': isActive(item.to) }"
      >
        <span class="text-base">{{ item.icon }}</span>
        <span class="font-semibold">{{ item.label }}</span>
      </NuxtLink>
    </nav>
  </aside>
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
