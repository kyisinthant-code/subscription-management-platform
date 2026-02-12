<template>
  <button
    class="flex items-center gap-2 rounded-full border border-mist-200 bg-white px-3 py-2 text-xs font-semibold text-ink-700 hover:border-brand-600 hover:text-brand-700"
    @click="language.toggle"
  >
    <span>{{ t('language') }}</span>
    <span class="rounded-full bg-brand-600/10 px-2 py-1 text-[10px] uppercase tracking-wide text-brand-700">
      {{ language.locale }}
    </span>
  </button>
</template>

<script setup lang="ts">
const language = useLanguageStore()
const { t } = useTranslations()
</script>
